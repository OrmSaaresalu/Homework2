import { createRouter, createWebHistory } from "vue-router";
import store from "../store";
import AddPostView from "../views/AddPostView.vue";
import ContactsView from "../views/ContactsView.vue";
import HomeView from "../views/HomeView.vue";
import LoginView from "../views/LoginView.vue";
import PostView from "../views/PostView.vue";
import SignupView from "../views/SignupView.vue";

const routes = [
  { path: "/", name: "home", component: HomeView, meta: { requiresAuth: true } },
  { path: "/posts/add", name: "add-post", component: AddPostView, meta: { requiresAuth: true } },
  { path: "/posts/:id(\\d+)", name: "post", component: PostView, meta: { requiresAuth: true } },
  { path: "/contacts", name: "contacts", component: ContactsView },
  { path: "/login", name: "login", component: LoginView, meta: { guestOnly: true } },
  { path: "/signup", name: "signup", component: SignupView, meta: { guestOnly: true } },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// Navigation guard: the server decides (via the JWT cookie) whether the user is logged in.
router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth && !to.meta.guestOnly) return;

  const isAuthenticated = await store.dispatch("auth/checkAuth");

  if (to.meta.requiresAuth && !isAuthenticated) return { name: "login" };
  if (to.meta.guestOnly && isAuthenticated) return { name: "home" };
});

export default router;
