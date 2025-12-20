<script setup>
/*import mailbox from '@/assets/svg/mailbox.vue'*/
</script>

<template>
  <div class="container">
    <div class="logo"></div>

    <div class="links">
      <router-link :to="{ name: 'home' }">Home</router-link>
      <router-link :to="{ name: 'about-us' }">About Us</router-link>
      <router-link :to="{ name: 'officers' }">Officers</router-link>
      <router-link :to="{ name: 'events' }">Events</router-link>
      <router-link :to="{ name: 'contact-us' }">Contact Us<!--<mailbox/>--></router-link>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

div.container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  padding: 10px 0 20px 0;
  background: #951a22;


  div.logo {
    height: 100px;
    width: 100px;
    /*background-color: #eaae23;*/
    background-image: url('../assets/photos/ger-club-logo.png');
    background-position: center;
    background-size: cover;
    border: 2px solid black;
    border-radius: 100px;
  }

  div.links {
    display: flex;
    flex-direction: row;
    gap: 10px;
    align-items: center;

    a {
      color: black;
      text-decoration: none;
      border: 2px solid black;
      border-radius: 7px;
      background: white;
      padding: 5px;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: 'Poppins', sans-serif;

      &:hover {
        background-color: rgb(253, 240, 210);
        color: black;
      }

    }

    @media (width < 600px) {
      font-size: 0.8rem;
    }

  }
}
</style>
