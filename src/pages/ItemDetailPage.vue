<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getGameById } from "../services/communicationManager"; 
import { useGemini } from "../composables/useGemini";

const route = useRoute();
const gameId = ref(null);
const gameDetail = ref(null);
const isLoading = ref(true);
const error = ref(null);
const { aiResponse, isGenerating, generateCreativeText } = useGemini();
async function fetchGameDetail() {
  isLoading.value = true;
  error.value = null;

  gameId.value = route.params.id;

  if (!gameId.value) {
    error.value = "ID de joc no trobat a la ruta.";
    isLoading.value = false;
    return;
  }

  try {
    const data = await getGameById(gameId.value);
    gameDetail.value = data;
  } catch (e) {
    console.error("Error carregant detall del joc:", e);
    error.value = "No s'ha pogut carregar la informació del joc.";
  } finally {
    isLoading.value = false;
  }
}

onMounted(() => {
  fetchGameDetail();
});
</script>
<template>
  <div class="container is-max-desktop pt-6">
    <div
      v-if="isLoading"
      class="notification is-info is-light has-text-centered"
    >
      Carregant detalls del joc...
    </div>
    <div
      v-else-if="error"
      class="notification is-danger is-light has-text-centered"
    >
      {{ error }}
    </div>

    <div v-else-if="gameDetail" class="card game-detail-card">
      <header
        class="card-header"
        style="background-color: var(--custom-pink-light)"
      >
        <p
          class="card-header-title is-size-3"
          style="color: var(--custom-pink-dark)"
        >
          {{ gameDetail.name }}
        </p>
      </header>

      <div class="card-content">
        <div class="columns">
          <div class="column is-one-third">
            <figure class="image is-4by3">
              <img
                :src="gameDetail.background_image"
                :alt="gameDetail.name"
                style="object-fit: cover"
              />
            </figure>
          </div>

          <div class="column is-two-thirds content">
            <h4 class="title is-4">Descripció:</h4>
            <div v-html="gameDetail.description"></div>

            <h4 class="title is-4 mt-5">Detalls Clau:</h4>
            <ul>
              <li>Data de Llançament: {{ gameDetail.released }}</li>
              <li>Puntuació Mitjana: {{ gameDetail.rating }} / 5</li>
              <li>
                Gèneres:
                <span
                  v-for="genre in gameDetail.genres"
                  :key="genre.id"
                  class="tag is-primary is-light mr-2"
                >
                  {{ genre.name }}
                </span>
              </li>
            </ul>
          </div>
          <br />
        </div>
      </div>
      <div class="ai-container">
        <h3 class="title is-5">Informació Extra (IA)</h3>

        <button
          class="button is-primary is-light"
          @click="generateCreativeText(gameDetail.name)"
          :disabled="isGenerating || !gameDetail.name"
        >
          {{ isGenerating ? "Pensant..." : "Generar dada curiosa" }}
        </button>

        <p
          v-if="aiResponse"
          class="notification is-light mt-3"
          style="background-color: var(--custom-pink-light)"
        >
          {{ aiResponse }}
        </p>
        <p
          v-else-if="aiResponse === '' && error"
          class="notification is-danger is-light mt-3"
        >
          {{ error }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.game-detail-card {
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}
.card-header-title {
  padding: 1rem 1.5rem;
}
.tag.is-primary.is-light {
  background-color: var(--custom-pink-light);
  color: var(--custom-pink-dark);
}

.ai-container {
  padding: 20px;
  border-top: 2px dashed var(--custom-pink-light);
  margin-top: 20px;
  margin-bottom: 20px;
}

.ai-container .title {
  color: var(--custom-pink);
  margin-bottom: 10px;
}

.ai-container .button.is-primary.is-light {
  background-color: var(--custom-pink-light);
  color: var(--custom-pink-dark);
  font-weight: bold;
  transition: background-color 0.3s;
}

.ai-container .button.is-primary.is-light:hover:not(:disabled) {
  background-color: var(--custom-pink);
  color: white;
}

.response-box {
  margin-top: 15px;
  padding: 15px;
  border-radius: 6px;
  line-height: 1.5;
  white-space: pre-wrap;
}
</style>
