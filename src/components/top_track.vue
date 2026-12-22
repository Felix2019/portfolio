<template>
  <div class="space-y-8">
    <!-- header -->
    <div v-reveal:left class="space-y-5">
      <span class="flex flex-row items-center space-x-6">
        <img
          class="h-12 w-12"
          src="../assets/images/spotify_icon_black.png"
          alt=""
        />
        <h2 class="font-bold text-3xl text-gray-900">Top Tracks</h2>
      </span>
      <p class="font-medium text-gray-500">
        My most played tracks on Spotify right now.
      </p>
    </div>

    <Loader v-if="isLoading" />
    <p v-else-if="error" class="font-medium text-gray-500">{{ error }}</p>

    <!-- track container -->
    <div
      v-else
      v-for="(song, index) in topTracks"
      :key="song.url"
      v-reveal="index * 120"
      class="w-full flex flex-col items-start p-6 space-y-6 bg-stone-800 rounded-md"
    >
      <p class="text-white text-3xl">{{ index + 1 }}.</p>
      <!-- information -->
      <div class="w-full flex flex-row items-start justify-between">
        <div class="flex flex-row space-x-5">
          <img
            class="h-24 w-24 rounded-md"
            :src="song.imageUrl"
            :alt="`Cover of ${song.title}`"
          />

          <span class="space-y-1 wrap-break-word">
            <h3 class="text-white font-bold text-lg">
              {{ song.title }}
            </h3>
            <p class="text-white text-sm">{{ song.artist }}</p>
          </span>
        </div>

        <!-- open song on Spotify -->
        <a
          :href="song.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Open ${song.title} on Spotify`"
          :title="`Open ${song.title} on Spotify`"
        >
          <Icon
            icon="akar-icons:link-chain"
            width="26"
            height="26"
            color="white"
          />
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { Icon } from "@iconify/vue";
import Loader from "./loader.vue";
import { SpotifyController } from "../controller/spotify_controller";

const topTracks = ref([]);
const isLoading = ref(true);
const error = ref(null);

const spotifyController = new SpotifyController();

onMounted(async () => {
  try {
    topTracks.value = await spotifyController.getTopTracks();
  } catch (e) {
    console.error("Loading top tracks failed:", e);
    error.value = "My top tracks can't be loaded right now.";
  } finally {
    isLoading.value = false;
  }
});
</script>
