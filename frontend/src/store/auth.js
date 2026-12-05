import { api } from "../api/client";

// The JWT is in an httpOnly cookie that JavaScript can't read, so the store only remembers
// whether the server last said we are logged in.
export default {
  namespaced: true,

  state: () => ({
    authenticated: false,
  }),

  getters: {
    isAuthenticated: (state) => state.authenticated,
  },

  mutations: {
    SET_AUTHENTICATED(state, authenticated) {
      state.authenticated = authenticated;
    },
  },

  actions: {
    // Asks the server whether the cookie holds a valid JWT. Used by the router's navigation guard.
    async checkAuth({ commit }) {
      try {
        const { authenticated } = await api.get("/auth/authenticate");
        commit("SET_AUTHENTICATED", authenticated);
        return authenticated;
      } catch {
        commit("SET_AUTHENTICATED", false);
        return false;
      }
    },

    async signup({ commit }, { email, password }) {
      await api.post("/auth/signup", { email, password });
      commit("SET_AUTHENTICATED", true);
    },

    async login({ commit }, { email, password }) {
      await api.post("/auth/login", { email, password });
      commit("SET_AUTHENTICATED", true);
    },

    async logout({ commit }) {
      try {
        await api.post("/auth/logout");
      } finally {
        commit("SET_AUTHENTICATED", false);
      }
    },

    // The server rejected the cookie (expired or invalid).
    sessionExpired({ commit }) {
      commit("SET_AUTHENTICATED", false);
    },
  },
};
