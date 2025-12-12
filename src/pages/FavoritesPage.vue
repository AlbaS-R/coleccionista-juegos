<script setup>
import { computed } from "vue";
import { useFavoritesStore } from "../stores/favoritesStore";
import ItemCard from "../components/ItemCard.vue";

const store = useFavoritesStore();

const favoriteGames = computed(() => store.favorites);
</script>
<template>
  <h1>Els meus Favorits</h1>

  <div class="results-grid">
    <ItemCard v-for="joc in favoriteGames" :key="joc.id" :item="joc">
      <template #actions>
        <button @click="store.removeFavorite(joc.id)">
          ❌ Treure de Favorits
        </button>
      </template>
    </ItemCard>
  </div>
</template>
<style scoped>
    .results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); 
  gap: 30px;
  margin-top: 50px;
}
</style>
