<script setup>
const props = defineProps({
  thumbnail: {
    type: String,
    required: true,
  },

  name: {
    type: String,
    required: true,
  },

  date: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="hero" :style="`background-image: url(./src/assets/photos/${props.thumbnail})`">
    <div class="opaque-footer">
      {{props.name}}
      <div class="event-date">{{props.date}}</div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

.hero {
  border: 2px solid black;
  border-radius: 15px;
  min-height: 300px;
  min-width: 400px;
/*  flex-grow: 1;*/
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center center;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  .opaque-footer {
    background-color: rgba(0, 0, 0, 0.65);
    font-family: 'Poppins', sans-serif;
    color: white;
    padding: 16px;
    border-radius: 0 0 14px 14px;
    display: flex;
    justify-content: space-between;

    .event-date {
      color: white;
      opacity: 0;
    }
  }

  &:hover {
    .opaque-footer {
      background-color: rgba(128, 0, 0, 0.65);
    }

    .event-date {
      opacity: 1;
    }
  }
}
</style>
