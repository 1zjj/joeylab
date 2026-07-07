<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ResearchItem } from '@/data/research'

const props = defineProps<{
  item: ResearchItem
}>()

const mediaRef = ref<HTMLElement | null>(null)
const videoRef = ref<HTMLVideoElement | null>(null)
const previewError = ref(false)
const videoError = ref(false)
const playBlocked = ref(false)

let observer: IntersectionObserver | null = null

const hasVideo = computed(() => Boolean(props.item.demoVideo?.trim()))

const showVideo = computed(() => hasVideo.value && !videoError.value)

const showPreview = computed(
  () =>
    !showVideo.value &&
    Boolean(props.item.previewImage?.trim()) &&
    !previewError.value,
)

const mediaLabel = computed(() => props.item.mediaLabel ?? 'Media preview')

function onPreviewError() {
  previewError.value = true
}

function onVideoError() {
  videoError.value = true
  playBlocked.value = false
}

async function tryPlayVideo() {
  if (!showVideo.value) return

  await nextTick()

  const video = videoRef.value
  if (!video) return

  video.muted = true
  video.defaultMuted = true
  video.playsInline = true

  try {
    await video.play()
    playBlocked.value = false
  } catch {
    playBlocked.value = true
  }
}

function stopVideo() {
  const video = videoRef.value
  if (!video) return

  video.pause()
}

function onMediaTap() {
  void tryPlayVideo()
}

onMounted(() => {
  if (showVideo.value) {
    void tryPlayVideo()
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          void tryPlayVideo()
        } else if (!entry.isIntersecting) {
          stopVideo()
        }
      }
    },
    { threshold: [0, 0.35, 0.6] },
  )

  if (mediaRef.value) {
    observer.observe(mediaRef.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
  stopVideo()
})

watch(
  () => props.item.demoVideo,
  () => {
    if (showVideo.value) {
      void tryPlayVideo()
    }
  },
)
</script>

<template>
  <article class="research-item">
    <div
      ref="mediaRef"
      class="research-media"
      @click="onMediaTap"
    >
      <video
        v-if="showVideo"
        ref="videoRef"
        class="research-video research-video--direct"
        :src="item.demoVideo"
        :poster="item.previewImage"
        autoplay
        muted
        playsinline
        loop
        preload="metadata"
        @canplay="tryPlayVideo"
        @loadedmetadata="tryPlayVideo"
        @error="onVideoError"
      />

      <img
        v-else-if="showPreview"
        :src="item.previewImage"
        :alt="`${item.title} preview`"
        class="research-poster"
        @error="onPreviewError"
      />

      <div
        v-else
        class="research-media-placeholder placeholder-media muted-text"
      >
        {{ mediaLabel }}
      </div>

      <button
        v-if="playBlocked"
        type="button"
        class="research-video-play-hint"
        @click.stop="onMediaTap"
      >
        Tap to play demo
      </button>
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
