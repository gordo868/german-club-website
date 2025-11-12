<script setup>
import eventData from '@/data/events.json'
import HeroContainer from '@/components/events/HeroContainer.vue'

const featuredItems = [eventData[0], eventData[1], eventData[5]]
</script>

<template>
  <p>This is my responsive one:</p>
  <hero-container :is-responsive="true" :items="featuredItems" />

  <p>This is my NON-responsive one:</p>
  <hero-container :is-responsive="false" :items="eventData" />


</template>

<style scoped>
</style>
