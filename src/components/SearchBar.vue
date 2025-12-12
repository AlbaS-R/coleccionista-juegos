<template>
  <div id="contenedor">
    <input
      type="text"
      v-model="searchQuery"
      placeholder="Nom del joc..."
      id="cercar"
    />
    <button @click="submitSearch" id="btn-cercar">Cercar</button>
  </div>
</template>

<script setup>
import { ref } from "vue";

const emit = defineEmits(["search"]);

const searchQuery = ref("");

function submitSearch() {
  if (searchQuery.value.trim() !== "") {
    emit("search", searchQuery.value.trim());
  }
}
</script>
<style scoped>
#contenedor {
  position: relative;
  column-gap: 10px;
}
#cercar {
  width: 100%;
  height: 50px;
  border-radius: 10px;
}
#btn-cercar {
  margin-top: 10px;
  margin-top: 10px;
  height: 30px;
  width: 10%;
  border-radius: 20px;
  text-align: center;
  justify-content: center;
}
</style>
