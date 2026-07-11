import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)

function getArg(name, defaultValue = '') {
  const exact = args.find((arg) => arg === name)
  if (exact) return 'true'

  const withValue = args.find((arg) => arg.startsWith(`${name}=`))
  if (!withValue) return defaultValue

  return withValue.slice(name.length + 1)
}

function hasFlag(name) {
  return args.includes(name)
}

const targetUrl =
  args.find((arg) => !arg.startsWith('--')) ||
  'http://localhost:5173/joeylab/'

const mode = getArg('--mode', 'desktop')
const bucketMs = Number(getArg('--bucket', '250'))
const waitAfterLoadMs = Number(getArg('--wait', '3000'))
const shouldScroll = hasFlag('--scroll')
const headed = hasFlag('--headed')
const useCache = hasFlag('--use-cache')
const throttle = getArg('--throttle', 'none')

const isMobileMode = mode === 'mobile'

const outRoot = path.resolve('reports/loading-audit')
fs.mkdirSync(outRoot, { recursive: true })

const stamp = new Date().toISOString().replace(/[:.]/g, '-')
const outDir = path.join(outRoot, `${stamp}-${mode}`)
fs.mkdirSync(outDir, { recursive: true })

function csvEscape(value) {
  const text = String(value ?? '')
  if (/[",\n]/.test(text)) {
    return `"${text.replaceAll('"', '""')}"`
  }
  return text
}

function writeCsv(filePath, rows) {
  if (!rows.length) {
    fs.writeFileSync(filePath, '', 'utf8')
    return
  }

  const headers = Object.keys(rows[0])
  const lines = [
    headers.map(csvEscape).join(','),
    ...rows.map((row) => headers.map((header) => csvEscape(row[header])).join(',')),
  ]

  fs.writeFileSync(filePath, lines.join('\n'), 'utf8')
}

function shortUrl(rawUrl) {
  try {
    const url = new URL(rawUrl)
    return `${url.pathname}${url.search ? '?…' : ''}`
  } catch {
    return rawUrl
  }
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return '0 B'
  if (bytes < 1024) return `${bytes.toFixed(0)} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

function getThrottleConfig(name) {
  const profiles = {
    none: null,
    fast4g: {
      offline: false,
      latency: 40,
      downloadThroughput: Math.floor((12 * 1024 * 1024) / 8),
      uploadThroughput: Math.floor((4 * 1024 * 1024) / 8),
    },
    slow4g: {
      offline: false,
      latency: 120,
      downloadThroughput: Math.floor((2 * 1024 * 1024) / 8),
      uploadThroughput: Math.floor((512 * 1024) / 8),
    },
    slow3g: {
      offline: false,
      latency: 300,
      downloadThroughput: Math.floor((750 * 1024) / 8),
      uploadThroughput: Math.floor((250 * 1024) / 8),
    },
  }

  return profiles[name] ?? null
}

function getResourceKind(url, mimeType, resourceType) {
  const clean = url.split('?')[0].toLowerCase()

  if (resourceType) return resourceType
  if (mimeType?.startsWith('image/')) return 'Image'
  if (mimeType?.startsWith('video/')) return 'Media'
  if (clean.endsWith('.mp4')) return 'Media'
  if (clean.endsWith('.webp') || clean.endsWith('.jpg') || clean.endsWith('.jpeg') || clean.endsWith('.png') || clean.endsWith('.svg')) return 'Image'
  if (clean.endsWith('.js')) return 'Script'
  if (clean.endsWith('.css')) return 'Stylesheet'
  if (clean.endsWith('.html')) return 'Document'
  return 'Other'
}

const browser = await chromium.launch({
  headless: !headed,
})

const context = await browser.newContext({
  viewport: isMobileMode
    ? { width: 390, height: 844 }
    : { width: 1440, height: 1000 },
  deviceScaleFactor: isMobileMode ? 3 : 1,
  isMobile: isMobileMode,
  hasTouch: isMobileMode,
  userAgent: isMobileMode
    ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
    : undefined,
})

const page = await context.newPage()
const client = await context.newCDPSession(page)

await client.send('Network.enable')
await client.send('Network.setCacheDisabled', {
  cacheDisabled: !useCache,
})

const throttleConfig = getThrottleConfig(throttle)
if (throttleConfig) {
  await client.send('Network.emulateNetworkConditions', throttleConfig)
}

const requests = new Map()
const chunks = []
const failures = []
const consoleMessages = []
const pageErrors = []

let firstNetworkTimestamp = null

function toMs(cdpTimestamp) {
  if (firstNetworkTimestamp == null) {
    firstNetworkTimestamp = cdpTimestamp
  }
  return Math.max(0, Math.round((cdpTimestamp - firstNetworkTimestamp) * 1000))
}

client.on('Network.requestWillBeSent', (event) => {
  const startMs = toMs(event.timestamp)

  requests.set(event.requestId, {
    requestId: event.requestId,
    url: event.request.url,
    shortUrl: shortUrl(event.request.url),
    method: event.request.method,
    resourceType: event.type,
    startMs,
    responseMs: null,
    endMs: null,
    durationMs: null,
    status: null,
    mimeType: '',
    fromDiskCache: false,
    fromServiceWorker: false,
    failed: false,
    failureReason: '',
    chunkBytes: 0,
    encodedBytes: 0,
    initiatorType: event.initiator?.type ?? '',
  })
})

client.on('Network.responseReceived', (event) => {
  const req = requests.get(event.requestId)
  if (!req) return

  req.responseMs = toMs(event.timestamp)
  req.status = event.response.status
  req.mimeType = event.response.mimeType
  req.fromDiskCache = Boolean(event.response.fromDiskCache)
  req.fromServiceWorker = Boolean(event.response.fromServiceWorker)
  req.resourceType = getResourceKind(req.url, req.mimeType, event.type)
})

client.on('Network.dataReceived', (event) => {
  const req = requests.get(event.requestId)
  const ms = toMs(event.timestamp)
  const bytes = event.encodedDataLength || event.dataLength || 0

  if (req) {
    req.chunkBytes += bytes
  }

  if (bytes > 0) {
    chunks.push({
      ms,
      requestId: event.requestId,
      bytes,
      url: req?.url ?? '',
      shortUrl: req?.shortUrl ?? event.requestId,
      resourceType: req?.resourceType ?? '',
    })
  }
})

client.on('Network.loadingFinished', (event) => {
  const req = requests.get(event.requestId)
  if (!req) return

  req.endMs = toMs(event.timestamp)
  req.durationMs = Math.max(0, req.endMs - req.startMs)
  req.encodedBytes = Math.max(event.encodedDataLength || 0, req.chunkBytes || 0)

  if (req.encodedBytes > 0 && req.chunkBytes === 0) {
    chunks.push({
      ms: req.endMs,
      requestId: event.requestId,
      bytes: req.encodedBytes,
      url: req.url,
      shortUrl: req.shortUrl,
      resourceType: req.resourceType,
    })
  }
})

client.on('Network.loadingFailed', (event) => {
  const req = requests.get(event.requestId)
  const endMs = toMs(event.timestamp)

  const failure = {
    requestId: event.requestId,
    url: req?.url ?? '',
    shortUrl: req?.shortUrl ?? event.requestId,
    resourceType: req?.resourceType ?? event.type,
    errorText: event.errorText,
    canceled: event.canceled,
    endMs,
  }

  failures.push(failure)

  if (req) {
    req.failed = true
    req.failureReason = event.errorText
    req.endMs = endMs
    req.durationMs = Math.max(0, req.endMs - req.startMs)
  }
})

page.on('console', (message) => {
  consoleMessages.push({
    type: message.type(),
    text: message.text(),
  })
})

page.on('pageerror', (error) => {
  pageErrors.push({
    message: error.message,
  })
})

console.log('')
console.log(`Target: ${targetUrl}`)
console.log(`Mode: ${mode}`)
console.log(`Bucket: ${bucketMs} ms`)
console.log(`Cache: ${useCache ? 'enabled' : 'disabled / cold load'}`)
console.log(`Throttle: ${throttle}`)
console.log(`Scroll: ${shouldScroll ? 'yes' : 'no'}`)
console.log('')

const startedAt = Date.now()

try {
  await page.goto(targetUrl, {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  })

  await page.waitForLoadState('networkidle', {
    timeout: 15000,
  }).catch(() => {})

  if (shouldScroll) {
    await page.waitForTimeout(800)

    const viewportHeight = page.viewportSize()?.height ?? 800
    const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight)

    for (let y = 0; y <= scrollHeight; y += Math.floor(viewportHeight * 0.75)) {
      await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y)
      await page.waitForTimeout(700)
    }

    await page.evaluate(() => window.scrollTo(0, 0))
  }

  await page.waitForTimeout(waitAfterLoadMs)
} finally {
  await browser.close()
}

const elapsedMs = Date.now() - startedAt
const resourceRows = Array.from(requests.values()).map((req) => ({
  resource_type: req.resourceType,
  status: req.status ?? '',
  bytes: req.encodedBytes || req.chunkBytes || 0,
  size: formatBytes(req.encodedBytes || req.chunkBytes || 0),
  start_ms: req.startMs,
  response_ms: req.responseMs ?? '',
  end_ms: req.endMs ?? '',
  duration_ms: req.durationMs ?? '',
  failed: req.failed ? 'yes' : 'no',
  failure_reason: req.failureReason,
  from_disk_cache: req.fromDiskCache ? 'yes' : 'no',
  from_service_worker: req.fromServiceWorker ? 'yes' : 'no',
  method: req.method,
  initiator_type: req.initiatorType,
  mime_type: req.mimeType,
  url: req.url,
  short_url: req.shortUrl,
}))

resourceRows.sort((a, b) => b.bytes - a.bytes)

const maxMs = Math.max(
  elapsedMs,
  ...chunks.map((chunk) => chunk.ms),
  ...resourceRows.map((row) => Number(row.end_ms) || 0),
)

const bucketCount = Math.max(1, Math.ceil(maxMs / bucketMs))
const buckets = Array.from({ length: bucketCount }, (_, index) => ({
  index,
  startMs: index * bucketMs,
  endMs: (index + 1) * bucketMs,
  bytes: 0,
  resourceBytes: new Map(),
  activeRequests: new Set(),
}))

for (const chunk of chunks) {
  const index = Math.min(bucketCount - 1, Math.floor(chunk.ms / bucketMs))
  const bucket = buckets[index]
  bucket.bytes += chunk.bytes

  const current = bucket.resourceBytes.get(chunk.requestId) ?? {
    bytes: 0,
    shortUrl: chunk.shortUrl,
    resourceType: chunk.resourceType,
  }

  current.bytes += chunk.bytes
  bucket.resourceBytes.set(chunk.requestId, current)
}

for (const req of requests.values()) {
  const startIndex = Math.max(0, Math.floor(req.startMs / bucketMs))
  const endIndex = Math.min(
    bucketCount - 1,
    Math.floor(((req.endMs ?? maxMs) || maxMs) / bucketMs),
  )

  for (let index = startIndex; index <= endIndex; index += 1) {
    buckets[index]?.activeRequests.add(req.requestId)
  }
}

const timelineRows = buckets.map((bucket) => {
  const topResources = Array.from(bucket.resourceBytes.values())
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, 5)
    .map((entry) => `${formatBytes(entry.bytes)} ${entry.resourceType} ${entry.shortUrl}`)
    .join(' | ')

  return {
    start_ms: bucket.startMs,
    end_ms: bucket.endMs,
    bytes: bucket.bytes,
    size: formatBytes(bucket.bytes),
    kbps: ((bucket.bytes / 1024) / (bucketMs / 1000)).toFixed(1),
    active_request_count: bucket.activeRequests.size,
    top_loading_resources: topResources,
  }
})

const totalBytes = resourceRows.reduce((sum, row) => sum + Number(row.bytes || 0), 0)
const imageBytes = resourceRows
  .filter((row) => row.resource_type === 'Image')
  .reduce((sum, row) => sum + Number(row.bytes || 0), 0)
const mediaBytes = resourceRows
  .filter((row) => row.resource_type === 'Media')
  .reduce((sum, row) => sum + Number(row.bytes || 0), 0)
const scriptBytes = resourceRows
  .filter((row) => row.resource_type === 'Script')
  .reduce((sum, row) => sum + Number(row.bytes || 0), 0)
const cssBytes = resourceRows
  .filter((row) => row.resource_type === 'Stylesheet')
  .reduce((sum, row) => sum + Number(row.bytes || 0), 0)

const peakBucket = timelineRows.reduce((best, row) => {
  return Number(row.bytes) > Number(best.bytes) ? row : best
}, timelineRows[0])

const report = {
  targetUrl,
  mode,
  bucketMs,
  cache: useCache ? 'enabled' : 'disabled',
  throttle,
  scroll: shouldScroll,
  elapsedMs,
  totalBytes,
  totalSize: formatBytes(totalBytes),
  imageBytes,
  imageSize: formatBytes(imageBytes),
  mediaBytes,
  mediaSize: formatBytes(mediaBytes),
  scriptBytes,
  scriptSize: formatBytes(scriptBytes),
  cssBytes,
  cssSize: formatBytes(cssBytes),
  requestCount: resourceRows.length,
  failedRequestCount: failures.length,
  peakBucket,
  topResources: resourceRows.slice(0, 20),
  failures,
  consoleMessages,
  pageErrors,
}

writeCsv(path.join(outDir, 'resource-summary.csv'), resourceRows)
writeCsv(path.join(outDir, 'traffic-timeline.csv'), timelineRows)
writeCsv(path.join(outDir, 'failed-requests.csv'), failures)
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2), 'utf8')

console.log('Summary')
console.log('-------')
console.log(`Total transfer: ${formatBytes(totalBytes)}`)
console.log(`Images: ${formatBytes(imageBytes)}`)
console.log(`Videos / media: ${formatBytes(mediaBytes)}`)
console.log(`Scripts: ${formatBytes(scriptBytes)}`)
console.log(`CSS: ${formatBytes(cssBytes)}`)
console.log(`Requests: ${resourceRows.length}`)
console.log(`Failed requests: ${failures.length}`)
console.log(`Peak bucket: ${peakBucket.start_ms}-${peakBucket.end_ms} ms, ${peakBucket.size}, ${peakBucket.kbps} KB/s`)
console.log('')

console.log('Top resources by transfer size')
console.log('------------------------------')
for (const row of resourceRows.slice(0, 15)) {
  console.log(`${row.size.padStart(10)}  ${String(row.resource_type).padEnd(12)}  ${row.short_url}`)
}

if (failures.length) {
  console.log('')
  console.log('Failed requests')
  console.log('---------------')
  for (const failure of failures) {
    console.log(`${failure.errorText}  ${failure.shortUrl}`)
  }
}

console.log('')
console.log(`Reports written to: ${outDir}`)
console.log(`- ${path.join(outDir, 'resource-summary.csv')}`)
console.log(`- ${path.join(outDir, 'traffic-timeline.csv')}`)
console.log(`- ${path.join(outDir, 'failed-requests.csv')}`)
console.log(`- ${path.join(outDir, 'report.json')}`)
