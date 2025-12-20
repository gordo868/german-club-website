<script setup>
import NavBar from '@/components/NavBar.vue'
</script>

<template>
  <section class="container">
    <header>
      <nav-bar />
    </header>

    <section class="content">
      <router-view />
    </section>

<!--    <footer>Made by Liz</footer>-->
  </section>
</template>

<style scoped>

* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;


  section.container {
    display: flex;
    flex-direction: column;
    gap: 10px;
    justify-content: center;

    .content {
      background-color: #f1f1f1;
      color: black;
      padding: 10px;
      border-radius: 10px;

      p {

        &:first-of-type {
          margin-top: 0;
        }

        &:last-of-type {
          margin-bottom: 0;
        }
      }
    }

   /* footer {
      text-align: center;
      padding: 10px;
      font-family: Roboto, sans-serif;
      margin: 0 auto;
    }*/
  }
}
</style>
