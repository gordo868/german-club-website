<script setup>
import allOfficersData from '@/data/officers.json'
import OfficerCard from '@/components/officers/OfficerCard.vue'
</script>

<template>
  <div class="all-officers">
    <officer-card v-for="officer in allOfficersData"
                  :key="officer.id" :data="officer" />
  </div>
</template>

<style scoped>
div.all-officers {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  flex-grow: 1;
}
</style>
