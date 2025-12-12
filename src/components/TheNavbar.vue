<script setup></script>
<template>
  <nav class="navbar is-primary" role="navigation" aria-label="main navigation">
    <div class="navbar-brand">
      <a class="navbar-item is-size-4 has-text-weight-bold" href="#">
        El Col·leccionista
      </a>
    </div>

    <div id="navbarBasicExample" class="navbar-menu is-active">
      <div class="navbar-start">
        <RouterLink to="/" class="navbar-item">Inici</RouterLink>
        <RouterLink to="/search" class="navbar-item">Cerca</RouterLink>
        <RouterLink to="/favorites" class="navbar-item"> Favorits </RouterLink>
      </div>
    </div>
  </nav>
</template>
<style scoped>
.navbar-item {
  padding: 0 1rem;
}
.navbar-item.router-link-active {
  border-bottom: 3px solid var(--custom-pink-light);
  color: white !important;
}
</style>
