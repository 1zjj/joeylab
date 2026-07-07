<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
import { mentoring } from '@/data/mentoring'
</script>

<template>
  <section class="lab-section">
    <SectionHeader title="Mentoring" />

    <div class="mentoring-list">
      <div v-for="member in mentoring" :key="member.name" class="mentoring-row">
        <span class="mentoring-name">{{ member.name }}</span>
        <span class="mentoring-detail">{{ member.detail }}</span>
      </div>
    </div>
  </section>
</template>
