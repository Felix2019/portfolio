<template>
  <div class="h-screen flex flex-col">
    <!-- app bar -->
    <header
      class="w-full h-14 flex flex-row items-center justify-between px-5 shadow bg-slate-100"
    >
      <div class="flex items-center space-x-4">
        <router-link to="/">
          <Icon icon="mdi:arrow-left" width="26" height="26" />
        </router-link>

        <h1 class="text-lg">{{ selectedProject }}</h1>
      </div>
    </header>

    <Loader v-if="isLoading" />

    <p v-if="error">{{ error }}</p>

    <div
      v-if="images"
      class="flex flex-1 overflow-x-scroll items-center justify-center"
    >
      <div class="flex flex-nowrap mx-8 space-x-10 md:space-x-20">
        <img
          v-for="(item, index) in images"
          :key="index"
          :src="item"
          alt="design-thumbnail"
          class="w-60 h-auto object-cover rounded-xl shadow md:w-64"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { storage } from "../firebase_config";
import { getDownloadURL, ref as storageRef, listAll } from "@firebase/storage";
import Loader from "../components/loader.vue";

const images = ref([]);
const isLoading = ref(true);
const error = ref(null);

const route = useRoute();
const selectedProject = route.params.project;

const folderRef = storageRef(storage, selectedProject.toLowerCase());

const getFolder = async () => {
  return await listAll(folderRef);
};

const downloadFiles = async () => {
  try {
    let folder = await getFolder();

    folder.items.map((item) => {
      const fileRef = storageRef(storage, item.fullPath);

      getDownloadURL(fileRef).then((url) => {
        images.value.push(url);
      });
    });
  } catch (e) {
    console.log(e);
    error.value = e;
  } finally {
    isLoading.value = false;
  }
};

onMounted(async () => {
  await downloadFiles();
});
</script>
