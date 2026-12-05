<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";
import AuthForm from "../components/AuthForm.vue";

const MIN_PASSWORD_LENGTH = 8; // keep in sync with the back-end (routes/auth.js)

const store = useStore();
const router = useRouter();

const email = ref("");
const password = ref("");
const serverError = ref("");
const submitting = ref(false);

const validationError = computed(() => {
  if (email.value.trim() === "") return "Enter your email address";
  if (password.value.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }
  return "";
});

const canSubmit = computed(() => validationError.value === "" && !submitting.value);

// Only show the validation message after the first submit attempt, so it doesn't nag while typing.
const submitted = ref(false);
const errorMessage = computed(() => (submitted.value ? validationError.value : "") || serverError.value);

async function onSubmit() {
  submitted.value = true;
  serverError.value = "";
  if (!canSubmit.value) return;

  submitting.value = true;
  try {
    await store.dispatch("auth/signup", { email: email.value.trim(), password: password.value });
    router.push({ name: "home" });
  } catch (error) {
    serverError.value = error.message;
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <section class="auth-page">
    <h1 class="visually-hidden">Signup</h1>

    <AuthForm
      v-model:email="email"
      v-model:password="password"
      password-autocomplete="new-password"
      :error="errorMessage"
      @submit="onSubmit"
    >
      <button class="pill-button" type="submit" :disabled="submitting">Signup</button>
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
