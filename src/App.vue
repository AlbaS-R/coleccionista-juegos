<script setup>
  import {ref} from 'vue';
  import NavBar from './components/TheNavbar.vue'
</script>

<template>
  <NavBar/>
  <RouterView />
</template>

<style >

:root {
  --custom-pink: #ff69b4; 
  --custom-pink-dark: #cc5590; 
  --custom-pink-light: #ffb6c1; 
  --color-dark-bg: #f7f7f7; 
}

.is-primary {
  background-color: var(--custom-pink) !important;
}

.button.is-primary {
    background-color: var(--custom-pink) !important;
    border-color: var(--custom-pink) !important;
    color: white !important;
}

.button.is-primary:hover {
    background-color: var(--custom-pink-dark) !important;
    border-color: var(--custom-pink-dark) !important;
}
</style>
