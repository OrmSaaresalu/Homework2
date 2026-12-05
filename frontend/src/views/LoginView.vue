<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";
import AuthForm from "../components/AuthForm.vue";

const store = useStore();
const router = useRouter();

const email = ref("");
const password = ref("");
const errorMessage = ref("");
const submitting = ref(false);

const canSubmit = computed(
  () => email.value.trim() !== "" && password.value !== "" && !submitting.value,
);

async function onSubmit() {
  if (!canSubmit.value) return;

  errorMessage.value = "";
  submitting.value = true;
  try {
    await store.dispatch("auth/login", { email: email.value.trim(), password: password.value });
    router.push({ name: "home" });
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    submitting.value = false;
  }
}

function goToSignup() {
  router.push({ name: "signup" });
}
</script>

<template>
  <section class="auth-page">
    <h1 class="visually-hidden">Login</h1>

    <AuthForm v-model:email="email" v-model:password="password" :error="errorMessage" @submit="onSubmit">
      <button class="pill-button" type="submit" :disabled="!canSubmit">Login</button>
      <span>Or</span>
      <button class="pill-button" type="button" @click="goToSignup">Signup</button>
    </AuthForm>
  </section>
</template>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  padding: 24px 0;
}
</style>
