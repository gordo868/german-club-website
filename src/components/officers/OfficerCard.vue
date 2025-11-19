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
      <img :src="props.data.image" />
      <span class="name" v-text="props.data.name"/>
      <span class="position" v-text="props.data.position"/>
      <div class="info">
        <span class="year" v-text="props.data.year"/>
        <span class="major" v-text="props.data.major"/>
        <span class="funFact" v-text="props.data.funFact"/>
      </div>
    </div>
  </div>
</template>

<style scoped>
div.card-border {
  padding: 10px;
  background-color: rgba(128, 0, 0);

  div.officer {
    background-color: white;
    padding: 5px;
    min-height: 350px;
    min-width: 225px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-family: Arial, Helvetica, sans-serif;

    img {
      width: 100%;
      height: 200px;
    }

    .name {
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
