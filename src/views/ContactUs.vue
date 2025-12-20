<script setup>

import Instagram from '@/assets/svg/instagram.vue'
import Discord from '@/assets/svg/discord.vue'
import Umn from '@/assets/svg/umn.vue'
</script>

<template>
  <div class="container">
    <h1>Send us an email using the form below!</h1>
    <form>

      <label for="name">Name</label>
      <input type="text" id="name" name="name" placeholder="Your name">

      <label for="email">Email</label>
      <input type="email" id="email" name="email" placeholder="email@example.com">

      <label for="subject">Subject</label>
      <input type="text" id="subject" name="subject" placeholder="Your subject">

      <label for="message">Message</label>
      <textarea id="message" name="message" placeholder="Write something..." style="height:150px"></textarea>

      <button><a href="mailto:gordo868@umn.edu">Send email</a></button>

    </form>

    <h1>Connect with us on Instagram, Discord, and GopherLink!</h1>
    <div class="buttons">
      <instagram/>
      <discord/>
      <umn/>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

form {
  width: 80%;
  margin: 0 auto;

/* Style inputs with type="text", select elements and textareas */
input[type=text], [type=email], select, textarea {
  width: 100%; /* Full width */
  padding: 12px; /* Some padding */
  border: 1px solid #ccc; /* Gray border */
  border-radius: 4px; /* Rounded borders */
  box-sizing: border-box; /* Make sure that padding and width stays in place */
  margin-top: 6px; /* Add a top margin */
  margin-bottom: 16px; /* Bottom margin */
  resize: vertical; /* Allow the user to vertically resize the textarea (not horizontally) */
  font-family: Roboto, sans-serif;
}

/* Style the submit button with a specific background color etc */

button {
  background-color: #951a22;
  padding: 12px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-family: Roboto, sans-serif;

  a {
    color: white;
    text-decoration: none;
  }
}

/* When moving the mouse over the submit button, add a yellow color */
button:hover {
  background-color: #eaae23;
}
}


/* Add a background color and some padding around the form */
.container {
  border-radius: 5px;
  background-color: #f1f1f1;
  padding: 15px 10px 30px 10px;
  font-family: 'Poppins', sans-serif;

  h1 {
    text-align: center;
    padding: 1rem 0 1rem 0;
    margin: 0;
  }

  .buttons {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;

  }
}
</style>
