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
      <p class="intro-title">{{ profile.title }}</p>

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
        <p class="intro-description">{{ profile.description }}</p>

        <ul class="intro-directions">
          <li v-for="(direction, index) in profile.researchDirections" :key="index">
            {{ index + 1 }}. {{ direction }}
          </li>
        </ul>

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
