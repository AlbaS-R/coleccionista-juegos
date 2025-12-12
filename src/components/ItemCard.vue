<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});
</script>
<template>
  <div class="card is-flex is-flex-direction-column" style="height: 100%">
    <div class="card-image">
      <figure class="image is-4by3">
        <img
          :src="item.background_image"
          :alt="item.name"
          style="object-fit: cover; height: 100%"
        />
      </figure>
    </div>
    <div class="card-content is-flex-grow-1">
      <h3 class="title is-5" style="color: var(--custom-pink-dark)">
        {{ item.name }}
      </h3>
      <p class="subtitle is-6 has-text-grey-light">
        Llançament: {{ item.released }}
      </p>
    </div>
    <footer class="card-footer" style="margin-top: auto">
      <div class="card-footer-item">
        <slot name="actions"></slot>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.card {
  background-color: white;
  border: 1px solid var(--custom-pink-light);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}
.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2), 0 0 10px var(--custom-pink);
}
.card-content {
  min-height: 80px;
}
</style>
