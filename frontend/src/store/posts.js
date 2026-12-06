import { api } from "../api/client";

export default {
  namespaced: true,

  state: () => ({
    posts: [],
    currentPost: null,
  }),

  getters: {
    allPosts: (state) => state.posts,
    hasPosts: (state) => state.posts.length > 0,
    currentPost: (state) => state.currentPost,
  },

  mutations: {
    SET_POSTS(state, posts) {
      state.posts = posts;
    },

    SET_CURRENT_POST(state, post) {
      state.currentPost = post;
    },
  },

  actions: {
    async fetchPosts({ commit }) {
      const posts = await api.get("/posts");
      commit("SET_POSTS", posts);
    },

    // Clears the old post first, so a previous post is never shown while the new one loads.
    // Errors (e.g. 404) are left for the component to handle.
    async fetchPost({ commit }, id) {
      commit("SET_CURRENT_POST", null);
      const post = await api.get(`/posts/${id}`);
      commit("SET_CURRENT_POST", post);
    },

    async addPost(_, body) {
      await api.post("/posts", { body });
    },

    async updatePost({ commit }, { id, body }) {
      const post = await api.put(`/posts/${id}`, { body });
      commit("SET_CURRENT_POST", post);
    },

    async deletePost(_, id) {
      await api.delete(`/posts/${id}`);
    },

    async deleteAllPosts({ commit }) {
      await api.delete("/posts");
      commit("SET_POSTS", []);
    },
  },
};
