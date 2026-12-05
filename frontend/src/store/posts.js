import { api } from "../api/client";

export default {
  namespaced: true,

  state: () => ({
    posts: [],
  }),

  getters: {
    allPosts: (state) => state.posts,
    hasPosts: (state) => state.posts.length > 0,
  },

  mutations: {
    SET_POSTS(state, posts) {
      state.posts = posts;
    },
  },

  actions: {
    async fetchPosts({ commit }) {
      const posts = await api.get("/posts");
      commit("SET_POSTS", posts);
    },

    // TODO (teammate): add the actions below. Components only dispatch them, they never commit.
    //   fetchPost(id), addPost(body), updatePost({ id, body }), deletePost(id), deleteAllPosts()
    // After a change, either refetch with fetchPosts or update state through a mutation.
  },
};
