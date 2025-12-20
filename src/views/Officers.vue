<script setup>

import OfficerContainer from '@/components/officers/OfficerContainer.vue'
</script>

<template>
  <section class="container">
  <h1>Our officers</h1>
  <officer-container/>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

section {
  background-color: #f1f1f1;
  margin: 0;
  padding: 15px 10px 15px 10px;
}
h1 {
  font-family: 'Poppins', sans-serif;
}
</style>
