<script setup>
</script>

<template>
  <section class="container">
    <section class="about-us-container">
      <h1>About Us</h1>
      <p>
        The German Club is a cultural organization
        dedicated to bringing together German language
        learners and anyone curious about German culture.
        Our goal is to create a welcoming and inclusive
        space where members can explore traditions,
        history, media, and everyday life from German-speaking
        countries. No prior knowledge of the German language
        is required—our events are hosted in English so
        that everyone can participate comfortably.
      </p>

      <p>
        For those who are interested in practicing German,
        we also offer optional speaking opportunities in a
        relaxed and supportive environment. Whether you’re
        just starting out, continuing your studies, or simply
        passionate about German culture, the German Club is
        a great place to connect, learn, and have fun with
        others who share your interests.
      </p>
    </section>

    <section class="faq-container">
    <h1>FAQ</h1>

      <p class="faq">Who can join the German Club?</p>
      <p class="answer">
        Any student is welcome! Whether you’re studying German,
        considering it, or simply curious about German culture,
        you’re encouraged to join.
      </p>

      <p class="faq">How often do you meet?</p>
      <p class="answer">
        We meeting in Folwell 420 from 5:30-6:30 PM every Tuesday
        for event planning and general discussions about the future
        of the club.
      </p>
      <p class="answer">
        We also have monthly events based around German culture, holidays,
        and celebrations. Check our calendar for our events. No German
        experience necessary!
      </p>

      <p class="faq">What kind of events you host?</p>
      <p class="answer">
        We host a variety of events, including cultural discussions,
        movie nights, game nights, food tastings, holiday celebrations,
        and casual language practice sessions.
      </p>

      <p class="faq">How do I stay up-to-date on events and announcements?</p>
      <p class="answer">
        You can follow us on social media, join our mailing list,
        or check our website regularly for updates.
      </p>
    </section>
  </section>


</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

.container {
  background-color: #f1f1f1;
  padding: 15px 10px 15px 10px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;

  h1 {
    font-family: 'Poppins', sans-serif;
    padding: 0;
  }

  p {
    font-family: Roboto, sans-serif;
  }

  .about-us-container {
    border: 2px solid black;
    background-color: white;
    border-radius: 20px;
    width: 80%;
    margin: 0 auto;
    padding: 0 10px 10px 10px;
  }

  .faq-container {
    border: 2px solid black;
    background-color: white;
    border-radius: 20px;
    width: 80%;
    margin: 0 auto;
    padding: 0 10px 10px 10px;

      .faq {
        font-family: 'Poppins', sans-serif;
        font-weight: bold;
        margin: 1.5rem 0 0 0;
        padding: 0;
      }

      .answer {
        font-family: Roboto, sans-serif;
        margin: 5px 0 0 0;
        padding: 0;
      }
  }
}


</style>
