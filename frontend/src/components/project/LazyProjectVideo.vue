<script setup lang="ts">
import { nextTick, ref } from 'vue'

defineProps<{
  title: string
  poster: string
  src: string
  caption?: string
}>()

const loaded = ref(false)
const videoRef = ref<HTMLVideoElement | null>(null)

async function tryPlay() {
  await nextTick()

  const video = videoRef.value
  if (!video) return

  video.muted = true
  video.defaultMuted = true
  video.volume = 0
  video.playsInline = true

  try {
    await video.play()
  } catch {
    // Keep controls visible; user can retry via native play button.
  }
}

function enforceMute() {
  const video = videoRef.value
  if (!video) return

  video.muted = true
  video.volume = 0
}

async function onPlayClick() {
  loaded.value = true
  await tryPlay()
}
</script>

<template>
  <div class="lazy-project-video">
    <h3 v-if="title" class="lazy-project-video__title">{{ title }}</h3>

    <button
      v-if="!loaded"
      type="button"
      class="lazy-project-video__trigger"
      :aria-label="`Play ${title}`"
      @click="onPlayClick"
    >
      <img
        :src="poster"
        :alt="`${title} poster`"
        class="lazy-project-video__poster"
        loading="lazy"
        decoding="async"
      />
      <span class="lazy-project-video__play-label">Play video</span>
    </button>

    <video
      v-else
      ref="videoRef"
      class="lazy-project-video__player"
      :src="src"
      :poster="poster"
      controls
      muted
      playsinline
      preload="none"
      @canplay="tryPlay"
      @loadedmetadata="tryPlay"
      @volumechange="enforceMute"
    />

    <p v-if="caption" class="lazy-project-video__caption">{{ caption }}</p>
  </div>
</template>
