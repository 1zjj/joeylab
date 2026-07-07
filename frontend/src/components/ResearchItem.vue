<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ResearchItem } from '@/data/research'

const props = defineProps<{
  item: ResearchItem
}>()

const previewError = ref(false)
const videoError = ref(false)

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
}
</script>

<template>
  <article class="research-item">
    <div class="research-media">
      <video
        v-if="showVideo"
        class="research-video research-video--direct"
        :src="item.demoVideo"
        :poster="item.previewImage"
        autoplay
        muted
        playsinline
        loop
        preload="metadata"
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
