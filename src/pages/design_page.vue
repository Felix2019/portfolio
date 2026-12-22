<template>
  <div class="h-screen flex flex-col">
    <!-- app bar -->
    <header
      class="w-full h-14 flex flex-row items-center justify-between px-5 shadow-sm bg-slate-100"
    >
      <div class="flex items-center space-x-4">
        <router-link to="/" aria-label="Back to home" title="Back to home">
          <Icon icon="mdi:arrow-left" width="26" height="26" />
        </router-link>

        <h1 class="text-lg">{{ selectedProject }}</h1>
      </div>
    </header>

    <Loader v-if="isLoading" />

    <p v-if="error">{{ error }}</p>

    <div
      v-if="images.length"
      class="flex flex-1 overflow-x-scroll items-center justify-center"
    >
      <div class="flex flex-nowrap mx-8 space-x-10 md:space-x-20">
        <img
          v-for="(item, index) in images"
          :key="index"
          :src="item"
          :alt="`${selectedProject} design ${index + 1}`"
          class="w-60 h-auto object-cover rounded-xl shadow-sm md:w-64"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { app } from "../firebase_config";
import { getStorage, getDownloadURL, ref as storageRef, listAll } from "firebase/storage";
import Loader from "../components/loader.vue";

const images = ref([]);
const isLoading = ref(true);
const error = ref(null);

const route = useRoute();
const selectedProject = route.params.project;

const storage = getStorage(app);

onMounted(async () => {
  try {
    const folder = await listAll(
      storageRef(storage, selectedProject.toLowerCase())
    );
    // keep the folder order and only show images once all URLs are resolved
    images.value = await Promise.all(folder.items.map(getDownloadURL));
  } catch (e) {
    error.value = e.message ?? e;
  } finally {
    isLoading.value = false;
  }
});
</script>
