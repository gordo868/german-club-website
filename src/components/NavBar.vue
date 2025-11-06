<script setup>
</script>

<template>
  <div class="container">
    <div class="logo"></div>

    <div class="links">
      <router-link :to="{ name: 'home' }">Home</router-link>
      <router-link :to="{ name: 'about-us' }">About Us</router-link>
      <router-link :to="{ name: 'contact-us' }">Contact Us</router-link>
    </div>
  </div>
</template>

<style scoped>
div.container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;

  div.logo {
    height: 200px;
    width: 200px;
    background-color: powderblue;
    border-radius: 100px;
  }

  div.links {
    display: flex;
    flex-direction: column;
    gap: 10px;

    a {
      color: darkblue;
      text-decoration: none;
      border: 1px solid darkblue;
      padding: 5px;

      &:hover {
        background-color: darkblue;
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
