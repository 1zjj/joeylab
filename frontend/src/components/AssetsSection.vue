<script setup lang="ts">
import { ref } from 'vue'
import SectionHeader from '@/components/SectionHeader.vue'
import { assets } from '@/data/assets'

const imageErrors = ref<Record<number, boolean>>({})

function onImageError(index: number) {
  imageErrors.value[index] = true
}
</script>

<template>
  <section class="lab-section">
    <SectionHeader title="Assets" />

    <div class="assets-grid">
      <article v-for="(asset, index) in assets" :key="asset.name" class="asset-card">
        <div class="asset-media">
          <img
            v-if="asset.image && !imageErrors[index]"
            :src="asset.image"
            :alt="asset.name"
            class="asset-image"
            @error="onImageError(index)"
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
  </section>
</template>
