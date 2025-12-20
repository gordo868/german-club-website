<script setup>
import HeroContainer from '@/components/events/HeroContainer.vue'
import eventData from '@/data/events.json'
const featuredItems = [eventData[0], eventData[1], eventData[2], eventData[3]]
</script>

<template>
  <div class="container">
    <h1>Events</h1>
  <div class="events-container">
    <iframe src="https://calendar.google.com/calendar/embed?src=c_c33600f30bf9f10e7557d651697b68a6aca7e12340857b2fb95aaf6e19c60cf6%40group.calendar.google.com&ctz=America%2FChicago" style="border: 2px solid black" width="800" height="600" frameborder="0" scrolling="no"></iframe>

    <div class="upcoming-events">
      <h1>Upcoming Events</h1>
      <p class="date">January 28</p>
      <p>Filmabend</p>

      <p class="date">February 10</p>
      <p>Valentinstag</p>

      <p class="date">March 26</p>
      <p>Frühlingsfest</p>

      <p class="date">April 25</p>
      <p>World Cup</p>
    </div>
  </div>

  <div class="past-events">
    <h1>Past Events</h1>
    <hero-container :is-responsive="true" :items="featuredItems" />
  </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

.container {
  background-color: #f1f1f1;
  margin: 0;
  padding: 15px 10px 15px 10px;

  h1 {
    font-family: 'Poppins', sans-serif;

  }
}
iframe {
  border-radius: 3%;
}
.events-container {
  display: flex;
  justify-content: center;
  padding-top: 1rem;
  gap: 1rem;
  flex-wrap: wrap;

  .upcoming-events {
    border: 2px solid black;
    background-color: white;
    padding: 0 1rem 1rem 1rem;
    height: max-content;
    border-radius: 8%;

    h1 {
      font-family: 'Poppins', sans-serif;
    }

    p {
      font-family: Roboto, sans-serif;
      margin-top: 0;
    }

    .date {
      font-weight: bold;
      font-size: 110%;
      margin-bottom: 0;
      margin-top: 0;
      padding: 0;
    }
  }
}

.past-events {
  padding: 1rem;
  margin: 0;

  h1 {
    font-family: 'Poppins', sans-serif;
    padding-bottom: 1rem;
  }

  p {
    font-family: Roboto, sans-serif;
    padding-top: 0;
  }
}
</style>
