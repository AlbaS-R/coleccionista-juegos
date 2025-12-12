import { createRouter, createWebHistory } from "vue-router";

import HomePage from "../pages/HomePage.vue";
import SearchPage from "../pages/SearchPage.vue";
import FavoritesPage from "../pages/FavoritesPage.vue";
import ItemDetailPage from "../pages/ItemDetailPage.vue";

const routes = [
  { path: "/", name: "Home", component: HomePage },
  { path: "/search", name: "Search", component: SearchPage },
  { path: "/favorites", name: "Favorites", component: FavoritesPage },
  { path: "/item/:id", name: "ItemDetail", component: ItemDetailPage },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
