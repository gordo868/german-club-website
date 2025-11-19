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
})
</script>

<template>
  <div class="hero" :style="`background-image: url(./src/assets/photos/${props.thumbnail})`">
    <div class="opaque-footer">{{props.name}}</div>
  </div>
</template>

<style scoped>
.hero {
  border: 1px solid black;
  border-radius: 15px;
  min-height: 300px;
  min-width: 400px;
  flex-grow: 1;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center center;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  .opaque-footer {
    background-color: rgba(0, 0, 0, 0.65);
    color: white;
    padding: 16px;
    text-transform: uppercase;
    border-radius: 0 0 14px 14px;

    &:hover {
      background-color: rgba(128, 0, 0,0.65);
    }
  }
}
</style>
