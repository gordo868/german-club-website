<script setup>
import eventData from '@/data/events.json'
import HeroContainer from '@/components/events/HeroContainer.vue'

const featuredItems = [eventData[0], eventData[1], eventData[5]]
</script>

<template>
  <h1>Wilkommen im German Club at UMN!</h1>
  <hero-container :is-responsive="true" :items="featuredItems" />

  <h2>About Us</h2>
  <p>This is where my "About Us" information goes.</p>

  <h2>Our Mission</h2>
  <p>This is where my "Our Mission" information goes.</p>

<!--  <p>This is my NON-responsive one:</p>-->
<!--  <hero-container :is-responsive="false" :items="eventData" />-->


</template>

<style scoped>

</style>
