<script setup>
// import eventData from '@/data/events.json'
// import HeroContainer from '@/components/events/HeroContainer.vue'
//
// const featuredItems = [eventData[0], eventData[1], eventData[5]]
</script>

<template>
  <section class="container">
    <h1>Wilkommen im German Club at UMN!</h1>
    <section class="border">
      <div class="image-container"></div>
    </section>
    <!--  <hero-container :is-responsive="true" :items="featuredItems" />-->

    <section class="about-us">
      <h2>Who We Are</h2>
      <p>
        The German Club is a cultural club that focuses on bringing together German language
        learners and people interested in German culture! Language proficiency is not required as
        our events are hosted in English. Still, we offer speaking opportunities for those looking
        to practice German!
      </p>

      <h2>Our Mission</h2>
      <p>
        Our mission is to foster an engaging and inclusive community where students can discover and
        appreciate the richness of German language and culture. We aim to make German-speaking
        cultures accessible to everyone by creating opportunities to learn about traditions,
        history, media, and contemporary life in a welcoming, low-pressure environment that values
        curiosity and openness.
      </p>

      <p>
        Through cultural events, social gatherings, and optional language practice, the German Club
        seeks to encourage cross-cultural understanding, global awareness, and meaningful
        connections among members. We strive to support both academic and personal exploration while
        building a supportive space where students can learn from one another, share interests, and
        celebrate cultural diversity together.
      </p>
    </section>
  </section>

  <!--  <p>This is my NON-responsive one:</p>-->
  <!--  <hero-container :is-responsive="false" :items="eventData" />-->
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

.container {
  background: #f1f1f1;
  padding: 15px 10px 30px 10px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  justify-content: center;

  h1 {
    font-family: 'Poppins', sans-serif;
    font-size: 210%;
    text-align: center;
    margin: 0;
  }

  .border {
    width: 80%;
    max-width: 820px;
    padding: 10px;
    margin: 0 auto;
    background-color: rgba(128, 0, 0);
    border-radius: 40px;


    .image-container {
      width: 98%;
      max-width: 800px;
      min-height: 350px;
      margin: 0 auto;
      border: 5px solid white;
      border-radius: 30px;
      background: url('/src/assets/photos/hero.PNG') no-repeat center;
      background-size: cover;
    }
  }

  .about-us {
    width: 80%;
    border: 2px solid black;
    border-radius: 20px;
    background-color: white;
    display: flex;
    flex-direction: column;
    margin: 0 auto;
    padding-bottom: 20px;

    h2 {
      font-family: 'Poppins', sans-serif;
      margin: 10px 10px 0 10px;
    }

    p {
      padding: 10px 0 0 0;
      margin: 0 10px 0 10px;
      font-family: Roboto, sans-serif;
    }
  }


}
</style>
