<script setup>
// Shared green card with the "Body" field, used by the add post and a post pages.
// The buttons are passed in through the default slot.
defineProps({
  heading: { type: String, required: true },
  error: { type: String, default: "" },
});
defineEmits(["submit"]);

const body = defineModel("body", { required: true });
</script>

<template>
  <form class="post-form" novalidate @submit.prevent="$emit('submit')">
    <h2 class="heading">{{ heading }}</h2>

    <div class="field">
      <label for="body">Body</label>
      <input id="body" v-model="body" type="text" placeholder="body" autocomplete="off" />
    </div>

    <p v-if="error" class="error" role="alert">{{ error }}</p>

    <div class="actions">
      <slot />
    </div>
  </form>
</template>

<style scoped>
.post-form {
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 22px;
  background: #e9f0dc;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.12);
}

.heading {
  margin: 0;
  text-align: center;
  font-size: 1.1em;
  font-weight: normal;
}

.field {
  display: grid;
  grid-template-columns: 80px 1fr;
  align-items: center;
  gap: 10px;
}

input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #c8d0b8;
  border-radius: 8px;
  background: #fff;
  font-family: inherit;
}

input:focus {
  outline: 2px solid #1f497d;
  outline-offset: 1px;
}

.error {
  margin: 0;
  padding: 8px 10px;
  border-radius: 6px;
  background: #fde8e8;
  color: #9b1c1c;
  font-size: 0.9em;
}

.actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

@media (max-width: 480px) {
  .field {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
