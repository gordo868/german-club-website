<script setup>
import mailbox from '@/assets/svg/mailbox.vue'
</script>

<template>
  <div class="container">
    <div class="logo"></div>

    <div class="links">
      <router-link :to="{ name: 'home' }">Home</router-link>
      <router-link :to="{ name: 'officers' }">Officers</router-link>
      <router-link :to="{ name: 'about-us' }">About Us</router-link>
      <router-link :to="{ name: 'contact-us' }">Contact Us<mailbox/></router-link>
    </div>
  </div>
</template>

<style scoped>
div.container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  margin: 10px 0 10px 0;

  div.logo {
    height: 200px;
    width: 200px;
    /*background-color: #eaae23;*/
    background-image: url('../assets/photos/ger-club-logo.png');
    background-position: center;
    background-size: cover;
    border-radius: 100px;
  }

  div.links {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;

    a {
      color: black;
      text-decoration: none;
      border: 1px solid black;
      padding: 5px;
      display: flex;
      align-items: center;
      gap: 0.5rem;

      &:hover {
        background-color: rgba(128, 0, 0);
        color: white;
      }
    }

    @media (width > 600px) {
      /* Overrides the flex-directions of column on div.links */
      flex-direction: row;
    }
  }
}
</style>
