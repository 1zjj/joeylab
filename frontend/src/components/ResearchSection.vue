<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionHeader from '@/components/SectionHeader.vue'
import ResearchItem from '@/components/ResearchItem.vue'
import { RESEARCH_DEFAULT_VISIBLE, research } from '@/data/research'

const showAllResearch = ref(false)

const hasMoreResearch = computed(() => research.length > RESEARCH_DEFAULT_VISIBLE)

const visibleResearchItems = computed(() =>
  showAllResearch.value
    ? research
    : research.slice(0, RESEARCH_DEFAULT_VISIBLE),
)

function toggleShowAllResearch() {
  showAllResearch.value = !showAllResearch.value
}
</script>

<template>
  <section class="lab-section">
    <SectionHeader title="Selected Research" />

    <div class="research-list">
      <ResearchItem
        v-for="item in visibleResearchItems"
        :key="item.id"
        :item="item"
      />
    </div>

    <button
      v-if="hasMoreResearch"
      type="button"
      class="news-toggle"
      @click="toggleShowAllResearch"
    >
      {{ showAllResearch ? 'Show less' : 'Show more' }}
    </button>
  </section>
</template>
