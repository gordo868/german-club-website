<script setup>
import eventData from '@/data/events.json'
import EventHero from '@/components/events/EventHero.vue'
</script>

<template>
  <div class="all-items">
    <event-hero v-for="thing in eventData" :key="thing.id"
      :thumbnail="thing.thumbnail"
      :name="thing.name"/>
  </div>
</template>

<style scoped>
div.all-items {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
