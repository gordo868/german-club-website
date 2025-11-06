<script setup>
import eventData from '@/data/events.json'

</script>

<template>
  <div class="all-items">
    <div class="item" v-for="thing in eventData" :key="thing.id">
      {{ thing.name }}
    </div>
  </div>
</template>

<style scoped>
div.all-items {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;

  div.item {
    border: 1px solid black;
    min-width: 400px;
  }
}
</style>
