<script setup>
import { useFavoritesStore } from "../stores/favoritesStore";
import ItemCard from "../components/ItemCard.vue";
import SearchBar from "../components/SearchBar.vue";
import { useSearch } from "../composables/useSearch";

const { query, results, loading, error, search } = useSearch();

const store = useFavoritesStore();

async function handleSearch(valor) {
  query.value = valor;
  await search();
}

function toggleFavorite(joc) {
  if (store.isFavorite(joc.id)) {
    store.removeFavorite(joc.id);
  } else {
    store.addFavorite(joc);
  }
}
</script>
<template>
  <div class="container is-max-desktop pt-6">
    <h1
      class="title is-2 has-text-centered mb-5"
      style="color: var(--custom-pink-dark)"
    >
      Cerca Avançada de Videojocs
    </h1>

    <div class="box has-background-white-ter p-5">
      <SearchBar @search="handleSearch" class="search-container-bulma" />
    </div>

    <div
      v-if="loading"
      class="notification is-info is-light has-text-centered mt-5"
    >
      Carregant jocs...
    </div>

    <div
      v-else-if="results && results.length > 0"
      class="columns is-multiline mt-5"
    >
      <div
        v-for="joc in results"
        :key="joc.id"
        class="column is-one-quarter-desktop is-half-tablet"
      >
        <ItemCard :item="joc">
          <template #actions>
            <div id="container-btn">
              <RouterLink
                :to="{ name: 'ItemDetail', params: { id: joc.id } }"
                :class="['button', 'is-primary', 'is-light']"
                id="detail"
              >
                Más detalles
              </RouterLink>
              <button
                @click="toggleFavorite(joc)"
                :class="[
                  'button',
                  'is-fullwidth',
                  store.isFavorite(joc.id) ? 'is-primary' : 'is-light',
                ]"
                id="btn-fav"
              >
                {{ store.isFavorite(joc.id) ? "❤" : "♡" }}
              </button>
            </div>
          </template>
        </ItemCard>
      </div>
    </div>
  </div>
</template>

<style scoped>
#detail {
  background-color: rgb(241, 241, 241);
  border-color: rgba(240, 248, 255, 0);
}
#detail :hover {
  background-color: rgb(114, 114, 114);
  border-color: rgba(240, 248, 255, 0);
}
#container-btn {
  display: flex;
}

#btn-fav {
  display: flex;
  width: 40px;
  margin-left: 20px;
}
.search-container-bulma :deep(input) {
  border-color: var(--custom-pink-dark);
}
.search-container-bulma :deep(button) {
  background-color: var(--custom-pink);
  color: white;
  font-weight: bold;
}
</style>
