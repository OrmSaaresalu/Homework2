<script setup>
import { computed } from "vue";

const props = defineProps({
  post: { type: Object, required: true },
});

const formattedDate = computed(() =>
  new Date(props.post.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }),
);

const postRoute = computed(() => ({ name: "post", params: { id: props.post.id } }));
</script>

<template>
  <router-link class="post" :to="postRoute">
    <time :datetime="post.created_at">{{ formattedDate }}</time>
    <p>{{ post.body }}</p>
  </router-link>
</template>

<style scoped>
.post {
  display: block;
  padding: 10px 14px;
  background: #d9d9d9;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.15);
  color: inherit;
  text-decoration: none;
  transition: background 0.15s;
}

.post:hover {
  background: #cfcfcf;
}

time {
  display: block;
  text-align: right;
  font-size: 0.85em;
}

p {
  margin: 14px 0 6px;
  overflow-wrap: anywhere;
}
</style>
