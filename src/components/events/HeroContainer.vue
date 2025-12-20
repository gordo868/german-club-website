<script setup>
import EventHero from '@/components/events/EventHero.vue'

const props = defineProps( {
  items: {
    type: Array,
    required: true,
  },

  isResponsive: {
    type: Boolean,
    required: true,
  },
})
</script>

<template>
  <div v-if="items.length > 0" class="all-items" :class="{ 'non-responsive': !isResponsive }">
    <event-hero
    v-for="item in props.items"
    :key="item.id"
    :thumbnail="item.thumbnail"
    :name="item.name"
    :date="item.date"
    />
  </div>

  <p v-else>You gotta give me something to work with!</p>

</template>

<style scoped>
div.all-items {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
}

div.non-responsive {
  overflow: scroll;
  flex-wrap: nowrap;
}
</style>
