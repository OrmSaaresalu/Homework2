import { createStore } from "vuex";
import { setUnauthorizedHandler } from "../api/client";
import auth from "./auth";
import posts from "./posts";

const store = createStore({
  modules: { auth, posts },
});

// If the server says we're not authenticated, update the state. App.vue then redirects to the login page.
setUnauthorizedHandler(() => store.dispatch("auth/sessionExpired"));

export default store;
