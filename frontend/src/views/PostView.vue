<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useStore } from "vuex";
import PostForm from "../components/PostForm.vue";

const store = useStore();
const route = useRoute();
const router = useRouter();

const post = computed(() => store.getters["posts/currentPost"]);
const postId = computed(() => route.params.id);

// The input edits this local copy; the store's post only changes after a successful update.
const draft = ref("");
const loading = ref(true);
const notFound = ref(false);
const errorMessage = ref("");
const busy = ref(false);

const canUpdate = computed(() => draft.value.trim() !== "" && !busy.value);
const canDelete = computed(() => !busy.value);

async function loadPost(id) {
  loading.value = true;
  notFound.value = false;
  errorMessage.value = "";
  try {
    await store.dispatch("posts/fetchPost", id);
    draft.value = post.value.body;
  } catch (error) {
    notFound.value = error.status === 404;
    errorMessage.value = notFound.value ? "" : error.message;
  } finally {
    loading.value = false;
  }
}

// Loads the post on mount and again if the id in the URL changes.
watch(postId, loadPost, { immediate: true });

async function updatePost() {
  if (!canUpdate.value) return;

  errorMessage.value = "";
  busy.value = true;
  try {
    await store.dispatch("posts/updatePost", { id: postId.value, body: draft.value.trim() });
    router.push({ name: "home" });
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    busy.value = false;
  }
}

async function deletePost() {
  errorMessage.value = "";
  busy.value = true;
  try {
    await store.dispatch("posts/deletePost", postId.value);
    router.push({ name: "home" });
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <section class="post-page">
    <h1 class="visually-hidden">A Post</h1>

    <p v-if="loading" class="message">Loading post...</p>

    <div v-else-if="notFound" class="message">
      <p>Post not found.</p>
      <router-link to="/">Back to home</router-link>
    </div>

    <PostForm
      v-else-if="post"
      v-model:body="draft"
      heading="A Post"
      :error="errorMessage"
      @submit="updatePost"
    >
      <button class="pill-button" type="submit" :disabled="!canUpdate">Update</button>
      <button class="pill-button" type="button" :disabled="!canDelete" @click="deletePost">
        Delete
      </button>
    </PostForm>

    <div v-else class="message">
      <p>{{ errorMessage }}</p>
      <router-link to="/">Back to home</router-link>
    </div>
  </section>
</template>

<style scoped>
.post-page {
  display: flex;
  justify-content: center;
  padding: 24px 0;
}

.message {
  text-align: center;
}

.message p {
  margin: 0 0 8px;
}
</style>
