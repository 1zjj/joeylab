<script setup lang="ts">
import type { ProfileBioBlock } from '@/data/profile'

withDefaults(
  defineProps<{
    blocks: ProfileBioBlock[]
    wrapperClass?: string
    paragraphClass?: string
    bulletClass?: string
    strongClass?: string
    linkClass?: string
    bulletMarkerClass?: string
    bulletContentClass?: string
  }>(),
  {
    wrapperClass: 'rich-text-blocks',
    paragraphClass: 'intro-description',
    bulletClass: 'intro-description intro-bullet',
    strongClass: 'intro-strong',
    linkClass: 'intro-text-link',
    bulletMarkerClass: 'intro-bullet-marker',
    bulletContentClass: 'intro-bullet-content',
  },
)
</script>

<template>
  <div :class="wrapperClass">
    <template v-for="(block, blockIndex) in blocks" :key="blockIndex">
      <p v-if="block.type === 'paragraph'" :class="paragraphClass">
        <template
          v-for="(segment, segmentIndex) in block.segments"
          :key="segmentIndex"
        >
          <span v-if="segment.type === 'text'">{{ segment.text }}</span>

          <strong
            v-else-if="segment.type === 'strong'"
            :class="strongClass"
          >{{ segment.text }}</strong>

          <a
            v-else-if="segment.type === 'link'"
            :href="segment.url"
            target="_blank"
            rel="noopener noreferrer"
            :class="linkClass"
          >{{ segment.text }}</a>
        </template>
      </p>

      <p
        v-else-if="block.type === 'bullet'"
        :class="bulletClass"
      >
        <span :class="bulletMarkerClass">•</span>
        <span :class="bulletContentClass">
          <template
            v-for="(segment, segmentIndex) in block.segments"
            :key="segmentIndex"
          >
            <span v-if="segment.type === 'text'">{{ segment.text }}</span>

            <strong
              v-else-if="segment.type === 'strong'"
              :class="strongClass"
            >{{ segment.text }}</strong>

            <a
              v-else-if="segment.type === 'link'"
              :href="segment.url"
              target="_blank"
              rel="noopener noreferrer"
              :class="linkClass"
            >{{ segment.text }}</a>
          </template>
        </span>
      </p>
    </template>
  </div>
</template>
