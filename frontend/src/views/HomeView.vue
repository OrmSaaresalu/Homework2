<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";
import PostItem from "../components/PostItem.vue";

const store = useStore();
const router = useRouter();

const posts = computed(() => store.getters["posts/allPosts"]);
const hasPosts = computed(() => store.getters["posts/hasPosts"]);
const statusMessage = ref("Loading posts...");

onMounted(async () => {
  try {
    await store.dispatch("posts/fetchPosts");
    statusMessage.value = "No posts yet.";
  } catch (error) {
    console.error("Failed to load posts:", error);
    statusMessage.value = "Could not load posts.";
  }
});

// App.vue redirects to the login page once the user is logged out.
async function logout() {
  try {
    await store.dispatch("auth/logout");
  } catch (error) {
    console.error("Logout failed:", error);
  }
}

function goToAddPost() {
  router.push({ name: "add-post" });
}

async function deleteAll() {
  if (!window.confirm("Delete all posts?")) return;

  try {
    await store.dispatch("posts/deleteAllPosts");
  } catch (error) {
    console.error("Failed to delete all posts:", error);
  }
}
</script>

<template>
  <section class="home">
    <h1 class="visually-hidden">Home</h1>
    <aside class="side"></aside>

    <div class="content">
      <button class="pill-button logout" type="button" @click="logout">Logout</button>

      <p v-if="!hasPosts" class="status">{{ statusMessage }}</p>
      <PostItem v-for="post in posts" :key="post.id" :post="post" />

      <div class="bottom-actions">
        <button class="pill-button" type="button" @click="goToAddPost">Add post</button>
        <button class="pill-button" type="button" :disabled="!hasPosts" @click="deleteAll">
          Delete all
        </button>
      </div>
    </div>

    <aside class="side"></aside>
  </section>
</template>

<style scoped>
.home {
  display: flex;
  gap: 10px;
}

.side {
  flex: 1;
  background: #bbb;
  border-radius: 8px;
}

.content {
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.logout {
  align-self: center;
  padding: 3px 18px;
  font-size: 0.85em;
}

.status {
  margin: 0;
  text-align: center;
}

.bottom-actions {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

@media (max-width: 600px) {
  .side {
    display: none;
  }
  .content {
    flex: 1;
  }
}
</style>
