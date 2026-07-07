<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ResearchItem } from '@/data/research'

const props = defineProps<{
  item: ResearchItem
}>()

const videoRef = ref<HTMLVideoElement | null>(null)
const previewError = ref(false)
const videoError = ref(false)
const isHovering = ref(false)

const hasVideo = computed(() => Boolean(props.item.demoVideo?.trim()))

const mediaLabel = computed(() => props.item.mediaLabel ?? 'Media preview')

const showPreview = computed(
  () => Boolean(props.item.previewImage?.trim()) && !previewError.value,
)

function onPreviewError() {
  previewError.value = true
}

function onVideoError() {
  videoError.value = true
  isHovering.value = false
}

function onMouseEnter() {
  if (!hasVideo.value || videoError.value) return

  isHovering.value = true
  const video = videoRef.value
  if (!video) return

  video.currentTime = 0
  void video.play().catch(() => {
    videoError.value = true
    isHovering.value = false
  })
}

function onMouseLeave() {
  isHovering.value = false
  const video = videoRef.value
  if (!video) return

  video.pause()
  video.currentTime = 0
}
</script>

<template>
  <article class="research-item">
    <div
      class="research-media"
      @mouseenter="onMouseEnter"
      @mouseleave="onMouseLeave"
    >
      <img
        v-if="showPreview"
        :src="item.previewImage"
        :alt="`${item.title} preview`"
        class="research-poster"
        :class="{ 'research-poster--hidden': isHovering && hasVideo && !videoError }"
        @error="onPreviewError"
      />
      <div
        v-else
        class="research-media-placeholder placeholder-media muted-text"
      >
        {{ mediaLabel }}
      </div>

      <video
        v-if="hasVideo"
        ref="videoRef"
        class="research-video"
        :class="{ 'research-video--visible': isHovering && !videoError }"
        :src="item.demoVideo"
        muted
        playsinline
        loop
        preload="none"
        @error="onVideoError"
      />

      <div
        v-if="hasVideo && videoError"
        class="research-media-caption muted-text"
      >
        Demo preview
      </div>
    </div>

    <div class="research-content">
      <h3 class="research-title">{{ item.title }}</h3>
      <p class="research-authors">{{ item.authors }}</p>
      <p class="research-status">{{ item.status }}</p>

      <p class="research-links">
        <template v-for="(link, index) in item.links" :key="link.label">
          <a :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
          <span v-if="index < item.links.length - 1"> / </span>
        </template>
      </p>

      <p class="research-description">{{ item.description }}</p>
    </div>
  </article>
</template>
