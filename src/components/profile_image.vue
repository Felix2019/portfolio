<template>
  <div class="animate__animated animate__zoomIn">
    <div
      v-if="!isLoaded"
      class="w-32 h-32 rounded-full bg-gray-200 animate-pulse"
    />

    <div v-show="isLoaded" class="profile relative grid place-items-center w-60 h-60 md:w-96 md:h-96">
      <!-- soft glow behind everything -->
      <div class="blob glow absolute inset-4" aria-hidden="true" />
      <!-- two morphing, rotating gradient blobs -->
      <div class="blob blob-back absolute inset-2" aria-hidden="true" />
      <div class="blob blob-front absolute inset-6 md:inset-8" aria-hidden="true" />

      <img
        src="../assets/images/profile_image.jpeg"
        alt="Felix Günthner"
        @load="onImgLoad"
        class="photo relative w-40 h-40 object-cover rounded-full shadow-lg border-4 border-white md:w-64 md:h-64"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const isLoaded = ref(false);

const onImgLoad = () => (isLoaded.value = true);
</script>

<style scoped>
.blob {
  border-radius: 30% 70% 70% 30% / 30% 52% 48% 70%;
}

.blob-front {
  background: linear-gradient(135deg, #f97316 0%, #fb923c 45%, #f43f5e 100%);
  animation:
    morph 10s ease-in-out infinite,
    spin 24s linear infinite;
}

.blob-back {
  background: linear-gradient(315deg, #fbbf24 0%, #f97316 55%, #ec4899 100%);
  opacity: 0.55;
  animation:
    morph 14s ease-in-out infinite reverse,
    spin 32s linear infinite reverse;
}

.glow {
  background: linear-gradient(90deg, #f97316, #f43f5e, #fbbf24);
  filter: blur(40px);
  animation:
    morph 12s ease-in-out infinite,
    pulse-glow 6s ease-in-out infinite;
}

.photo {
  animation: float 6s ease-in-out infinite;
  transition: transform 0.4s ease;
}

.profile:hover .photo {
  transform: scale(1.05);
}

@keyframes morph {
  0%,
  100% {
    border-radius: 30% 70% 70% 30% / 30% 52% 48% 70%;
  }
  25% {
    border-radius: 58% 42% 33% 67% / 45% 68% 32% 55%;
  }
  50% {
    border-radius: 45% 55% 62% 38% / 66% 34% 66% 34%;
  }
  75% {
    border-radius: 67% 33% 47% 53% / 37% 60% 40% 63%;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes pulse-glow {
  0%,
  100% {
    opacity: 0.45;
    transform: scale(1);
  }
  50% {
    opacity: 0.75;
    transform: scale(1.08);
  }
}

@keyframes float {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -10px;
  }
}

/* calm version for visitors who prefer reduced motion */
@media (prefers-reduced-motion: reduce) {
  .blob,
  .photo {
    animation: none;
  }
}
</style>
