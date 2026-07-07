<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionHeader from '@/components/SectionHeader.vue'
import { NEWS_DEFAULT_VISIBLE, news, type NewsHighlight } from '@/data/news'

const expanded = ref(false)

const hasMore = computed(() => news.length > NEWS_DEFAULT_VISIBLE)

const visibleNews = computed(() =>
  expanded.value ? news : news.slice(0, NEWS_DEFAULT_VISIBLE),
)

function toggleExpanded() {
  expanded.value = !expanded.value
}

function renderSegments(text: string, highlights?: NewsHighlight[]) {
  if (!highlights?.length) {
    return [{ text, highlight: false as const, type: undefined }]
  }

  const segments: Array<{
    text: string
    highlight: boolean
    type?: 'red' | 'blue'
  }> = []
  let remaining = text

  const sorted = [...highlights].sort((a, b) => text.indexOf(a.text) - text.indexOf(b.text))

  for (const item of sorted) {
    const index = remaining.indexOf(item.text)
    if (index === -1) continue

    if (index > 0) {
      segments.push({ text: remaining.slice(0, index), highlight: false })
    }

    segments.push({ text: item.text, highlight: true, type: item.type })
    remaining = remaining.slice(index + item.text.length)
  }

  if (remaining) {
    segments.push({ text: remaining, highlight: false })
  }

  return segments.length ? segments : [{ text, highlight: false as const, type: undefined }]
}
</script>

<template>
  <section class="lab-section">
    <SectionHeader title="News" />

    <ul class="news-list">
      <li v-for="(item, index) in visibleNews" :key="index" class="news-item">
        <span class="news-bullet">•</span>
        <span class="news-date">{{ item.date }}</span>
        <span class="news-text">
          <template
            v-for="(segment, segIndex) in renderSegments(item.text, item.highlights)"
            :key="segIndex"
          >
            <span
              v-if="segment.highlight"
              :class="segment.type === 'red' ? 'highlight-red' : 'highlight-blue'"
            >
              {{ segment.text }}
            </span>
            <template v-else>{{ segment.text }}</template>
          </template>
        </span>
      </li>
    </ul>

    <button
      v-if="hasMore"
      type="button"
      class="news-toggle"
      @click="toggleExpanded"
    >
      {{ expanded ? '[show less]' : '[show more]' }}
    </button>
  </section>
</template>
