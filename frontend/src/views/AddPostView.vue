<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";
import PostForm from "../components/PostForm.vue";

const store = useStore();
const router = useRouter();

const body = ref("");
const errorMessage = ref("");
const submitting = ref(false);

const canSubmit = computed(() => body.value.trim() !== "" && !submitting.value);

async function onSubmit() {
  if (!canSubmit.value) return;

  errorMessage.value = "";
  submitting.value = true;
  try {
    await store.dispatch("posts/addPost", body.value.trim());
    router.push({ name: "home" });
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <section class="post-page">
    <h1 class="visually-hidden">Add Post</h1>

    <PostForm v-model:body="body" heading="Add Post" :error="errorMessage" @submit="onSubmit">
      <button class="pill-button" type="submit" :disabled="!canSubmit">Add</button>
    </PostForm>
  </section>
</template>

<style scoped>
.post-page {
  display: flex;
  justify-content: center;
  padding: 24px 0;
}
</style>
