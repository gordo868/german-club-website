<script setup>
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="card-border">
    <div class="officer">
      <div class="hero" :style="`background-image: url(./src/assets/photos/${props.data.image})`"/>

      <span class="name" v-text="props.data.name"/>
      <span class="position" v-text="props.data.position"/>
      <div class="info">
        <span class="year" v-text="props.data.year"/>
        <span class="major" v-text="props.data.major"/>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

div.card-border {
  padding: 10px;
  background-color: rgba(128, 0, 0);
  border-radius: 10px;

  div.officer {
    background-color: white;
    padding: 5px;
    border-radius: 5px;
    min-height: 350px;
    min-width: 225px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-family: Roboto, sans-serif;

    .hero {
      width: 225px;
      height: 300px;
      background-size: cover;
    }

    .name {
      font-family: 'Poppins', sans-serif;
      font-weight: bold;
      font-size: 110%;
    }

    .position {
      font-style: italic;
    }

    .info {
      display: flex;
      flex-direction: column;
      margin-top: 10px;
    }
  }
}
</style>
