<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '@/data/profile'

const imageError = ref(false)

function onImageError() {
  imageError.value = true
}
</script>

<template>
  <section class="lab-section intro-section">
    <div class="intro-grid">
      <p class="intro-lab-name">{{ profile.labName }}</p>
      <h1 class="intro-name">{{ profile.name }}</h1>
      <p v-if="profile.title" class="intro-title">{{ profile.title }}</p>

      <div class="intro-image-wrap">
        <img
          v-if="profile.image && !imageError"
          :src="profile.image"
          :alt="profile.imageAlt ?? 'Profile photo'"
          class="intro-image"
          @error="onImageError"
        />
        <div
          v-else
          class="intro-image-placeholder placeholder-box"
          :aria-label="profile.photoLabel ?? 'Profile photo'"
        >
          <span v-if="profile.photoLabel" class="placeholder-media muted-text">
            {{ profile.photoLabel }}
          </span>
        </div>
      </div>

      <div class="intro-body">
        <div class="intro-bio">
          <template v-for="(block, blockIndex) in profile.bioBlocks" :key="blockIndex">
            <p v-if="block.type === 'paragraph'" class="intro-description">
              <template
                v-for="(segment, segmentIndex) in block.segments"
                :key="segmentIndex"
              >
                <span v-if="segment.type === 'text'">{{ segment.text }}</span>

                <strong
                  v-else-if="segment.type === 'strong'"
                  class="intro-strong"
                >{{ segment.text }}</strong>

                <a
                  v-else-if="segment.type === 'link'"
                  :href="segment.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="intro-text-link"
                >{{ segment.text }}</a>
              </template>
            </p>

            <p
              v-else-if="block.type === 'bullet'"
              class="intro-description intro-bullet"
            >
              <span class="intro-bullet-marker">•</span>
              <span class="intro-bullet-content">
                <template
                  v-for="(segment, segmentIndex) in block.segments"
                  :key="segmentIndex"
                >
                  <span v-if="segment.type === 'text'">{{ segment.text }}</span>

                  <strong
                    v-else-if="segment.type === 'strong'"
                    class="intro-strong"
                  >{{ segment.text }}</strong>

                  <a
                    v-else-if="segment.type === 'link'"
                    :href="segment.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="intro-text-link"
                  >{{ segment.text }}</a>
                </template>
              </span>
            </p>
          </template>
        </div>

        <p class="intro-links">
          <template v-for="(link, index) in profile.links" :key="`${link.label}-${index}`">
            <span
              v-if="link.type === 'plain'"
              class="intro-link intro-link-plain"
            >{{ link.label }}</span>

            <a
              v-else-if="link.type === 'icon' && link.url && link.icon"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="intro-icon-link"
              :aria-label="link.ariaLabel ?? link.label"
            >
              <img
                :src="link.icon"
                :alt="link.label"
                class="intro-link-icon"
              />
            </a>

            <a
              v-else-if="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="intro-link"
            >{{ link.label }}</a>

            <span v-if="index < profile.links.length - 1" class="intro-link-sep">/</span>
          </template>
        </p>
      </div>
    </div>
  </section>
</template>
