<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
import RichTextBlocks from '@/components/RichTextBlocks.vue'
import { profile } from '@/data/profile'
</script>

<template>
  <section class="lab-section interests-section">
    <SectionHeader title="Interests" />

    <div class="interests-body">
      <RichTextBlocks
        :blocks="profile.interestsBlocks"
        wrapper-class="interests-content"
        paragraph-class="interests-paragraph"
        bullet-class="interests-paragraph interests-bullet"
        strong-class="intro-strong"
        link-class="intro-text-link"
        bullet-marker-class="intro-bullet-marker"
        bullet-content-class="intro-bullet-content"
      />
    </div>
  </section>
</template>
