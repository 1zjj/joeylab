<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ResearchItem } from '@/data/research'

const props = defineProps<{
  item: ResearchItem
}>()

const mediaRef = ref<HTMLElement | null>(null)
const videoRef = ref<HTMLVideoElement | null>(null)
const isTouchDevice = ref(false)
const shouldLoadVideo = ref(false)
const previewError = ref(false)
const videoError = ref(false)
const mobileAnimationError = ref(false)
const playBlocked = ref(false)

let observer: IntersectionObserver | null = null

const hasVideo = computed(() => Boolean(props.item.demoVideo?.trim()))

const showVideo = computed(() => hasVideo.value && !videoError.value)

const hasMobileAnimation = computed(
  () =>
    Boolean(props.item.mobileAnimation?.trim()) &&
    !mobileAnimationError.value,
)

const useMobileAnimation = computed(
  () => isTouchDevice.value && hasMobileAnimation.value,
)

const showPosterBeforeVideo = computed(
  () =>
    !useMobileAnimation.value &&
    showVideo.value &&
    !shouldLoadVideo.value &&
    Boolean(props.item.previewImage?.trim()) &&
    !previewError.value,
)

const showPreview = computed(
  () =>
    !useMobileAnimation.value &&
    !showVideo.value &&
    Boolean(props.item.previewImage?.trim()) &&
    !previewError.value,
)

const mediaLabel = computed(() => props.item.mediaLabel ?? 'Media preview')

async function tryPlayVideo() {
  if (!showVideo.value || useMobileAnimation.value || !shouldLoadVideo.value) return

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

function pauseVideo() {
  const video = videoRef.value
  if (!video) return
  video.pause()
}

function onPreviewError() {
  previewError.value = true
}

function onVideoError() {
  videoError.value = true
  playBlocked.value = false
}

function onMobileAnimationError() {
  mobileAnimationError.value = true
}

function onMediaTap() {
  if (useMobileAnimation.value) return

  if (showVideo.value && !shouldLoadVideo.value) {
    shouldLoadVideo.value = true
  }

  void tryPlayVideo()
}

function setupVideoObserver() {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          shouldLoadVideo.value = true
          void tryPlayVideo()
        } else if (!entry.isIntersecting) {
          pauseVideo()
        }
      }
    },
    { threshold: [0, 0.25, 0.5, 0.75] },
  )

  if (mediaRef.value) {
    observer.observe(mediaRef.value)
  }
}

onMounted(async () => {
  isTouchDevice.value = window.matchMedia('(hover: none), (pointer: coarse)').matches

  await nextTick()

  if (!useMobileAnimation.value) {
    setupVideoObserver()
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
  pauseVideo()
})

watch(showVideo, (value) => {
  if (value && !useMobileAnimation.value && shouldLoadVideo.value) {
    void tryPlayVideo()
  }
})

watch(shouldLoadVideo, (value) => {
  if (value && showVideo.value && !useMobileAnimation.value) {
    void tryPlayVideo()
  }
})

watch(useMobileAnimation, (value) => {
  if (value) {
    observer?.disconnect()
    observer = null
    pauseVideo()
    playBlocked.value = false
    return
  }

  if (showVideo.value && !observer) {
    setupVideoObserver()
  }
})
</script>

<template>
  <article class="research-item">
    <div
      ref="mediaRef"
      class="research-media"
      @click="onMediaTap"
    >
      <img
        v-if="useMobileAnimation"
        :src="item.mobileAnimation"
        :alt="`${item.title} demo animation`"
        class="research-poster research-mobile-animation"
        @error="onMobileAnimationError"
      />

      <video
        v-else-if="showVideo && shouldLoadVideo"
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
        v-else-if="showPosterBeforeVideo || showPreview"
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
        v-if="showVideo && playBlocked && !useMobileAnimation"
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
