<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import SectionHeader from '@/components/SectionHeader.vue'
import { assets } from '@/data/assets'

const trackWrapRef = ref<HTMLElement | null>(null)
const repeatedAssets = computed(() => [...assets, ...assets, ...assets])
const imageErrors = ref<Record<string, boolean>>({})

let animationFrameId = 0
let resumeTimer: number | undefined
let segmentWidth = 0
let isUserInteracting = false
let lastFrameTime = 0
let scrollRemainder = 0

const AUTO_SCROLL_SPEED = 40
const MAX_FRAME_DELTA_MS = 64

function onImageError(key: string) {
  imageErrors.value[key] = true
}

function measureSegmentWidth() {
  const container = trackWrapRef.value
  if (!container) return

  const totalScrollableWidth = container.scrollWidth
  segmentWidth = totalScrollableWidth / 3

  if (segmentWidth > 0) {
    container.scrollLeft = segmentWidth
  }
}

function normalizeScrollPosition() {
  const container = trackWrapRef.value
  if (!container || segmentWidth <= 0) return

  if (container.scrollLeft < segmentWidth * 0.5) {
    container.scrollLeft += segmentWidth
  } else if (container.scrollLeft > segmentWidth * 1.5) {
    container.scrollLeft -= segmentWidth
  }
}

function autoScroll(timestamp: number) {
  const container = trackWrapRef.value

  if (lastFrameTime === 0) {
    lastFrameTime = timestamp
  }

  let deltaTime = timestamp - lastFrameTime
  lastFrameTime = timestamp
  deltaTime = Math.min(deltaTime, MAX_FRAME_DELTA_MS)

  if (container && !isUserInteracting && segmentWidth > 0) {
    const distance = (AUTO_SCROLL_SPEED * deltaTime) / 1000
    scrollRemainder += distance

    if (scrollRemainder >= 1) {
      const scrollPixels = Math.floor(scrollRemainder)
      container.scrollLeft += scrollPixels
      scrollRemainder -= scrollPixels
      normalizeScrollPosition()
    }
  }

  animationFrameId = window.requestAnimationFrame(autoScroll)
}

function pauseAutoScroll() {
  isUserInteracting = true
  lastFrameTime = 0

  if (resumeTimer) {
    window.clearTimeout(resumeTimer)
    resumeTimer = undefined
  }
}

function scheduleResumeAutoScroll() {
  if (resumeTimer) {
    window.clearTimeout(resumeTimer)
  }

  resumeTimer = window.setTimeout(() => {
    isUserInteracting = false
    lastFrameTime = 0
    normalizeScrollPosition()
  }, 900)
}

function onManualScroll() {
  normalizeScrollPosition()
}

function onResize() {
  measureSegmentWidth()
}

onMounted(async () => {
  await nextTick()
  measureSegmentWidth()
  animationFrameId = window.requestAnimationFrame(autoScroll)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.cancelAnimationFrame(animationFrameId)

  if (resumeTimer) {
    window.clearTimeout(resumeTimer)
    resumeTimer = undefined
  }

  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <section class="lab-section">
    <SectionHeader title="Assets" />

    <div class="assets-carousel">
      <div
        ref="trackWrapRef"
        class="assets-track-wrap"
        @scroll="onManualScroll"
        @pointerdown="pauseAutoScroll"
        @pointerup="scheduleResumeAutoScroll"
        @pointercancel="scheduleResumeAutoScroll"
        @mouseenter="pauseAutoScroll"
        @mouseleave="scheduleResumeAutoScroll"
        @touchstart.passive="pauseAutoScroll"
        @touchend.passive="scheduleResumeAutoScroll"
      >
        <div class="assets-track">
          <article
            v-for="(asset, index) in repeatedAssets"
            :key="`${asset.name}-${index}`"
            class="asset-card"
          >
            <div class="asset-media">
              <img
                v-if="asset.image && !imageErrors[`${asset.name}-${index}`]"
                :src="asset.image"
                :alt="asset.name"
                class="asset-image"
                loading="lazy"
                @error="onImageError(`${asset.name}-${index}`)"
              />
              <div
                v-else
                class="asset-image-placeholder placeholder-box placeholder-media muted-text"
              >
                {{ asset.mediaLabel ?? 'Media preview' }}
              </div>
            </div>

            <div class="asset-body">
              <h3 class="asset-name">{{ asset.name }}</h3>
              <p class="asset-description">{{ asset.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
