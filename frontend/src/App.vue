<script setup>
import { computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useStore } from "vuex";
import AppHeader from "./components/AppHeader.vue";
import AppFooter from "./components/AppFooter.vue";

const store = useStore();
const route = useRoute();
const router = useRouter();

const isAuthenticated = computed(() => store.getters["auth/isAuthenticated"]);

// Whenever the user becomes logged out (logout button, or the server rejected an expired token)
// while on a protected page, send them to the login page.
watch(isAuthenticated, (loggedIn) => {
  if (!loggedIn && route.meta.requiresAuth) {
    router.push({ name: "login" });
  }
});
</script>

<template>
  <AppHeader />
  <main>
    <router-view />
  </main>
  <AppFooter />
</template>
