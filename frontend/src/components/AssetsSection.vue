<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionHeader from '@/components/SectionHeader.vue'
import { assets } from '@/data/assets'

const duplicatedAssets = computed(() => [...assets, ...assets])

const imageErrors = ref<Record<string, boolean>>({})

function onImageError(key: string) {
  imageErrors.value[key] = true
}
</script>

<template>
  <section class="lab-section">
    <SectionHeader title="Assets" />

    <div class="assets-carousel">
      <div class="assets-track-wrap">
        <div class="assets-track">
          <article
            v-for="(asset, index) in duplicatedAssets"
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
