<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
import ResearchItem from '@/components/ResearchItem.vue'
import { research } from '@/data/research'
</script>

<template>
  <section class="lab-section">
    <SectionHeader title="Selected Research" />

    <div class="research-list">
      <ResearchItem v-for="item in research" :key="item.id" :item="item" />
    </div>
  </section>
</template>
