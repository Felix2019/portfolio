<template>
  <div class="animate__animated animate__zoomIn">
    <div
      v-if="!isLoaded"
      class="w-32 h-32 rounded-full bg-gray-200 animate-pulse"
    />

    <div id="profileImage" class="shadow-sm ">
      <img
        src="../assets/images/profile_image.jpeg"
        alt="Felix Günthner"
        @load="onImgLoad"
        v-show="isLoaded"
        class="w-40 h-40 object-cover rounded-full shadow-lg border-4 border-white md:w-64 md:h-64 animate__animated animate__fadeIn animate__faster"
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
#profileImage {
  padding: 30px 60px 30px 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f97316;
  animation: anim 8s infinite;
}

@keyframes anim {
  0%,
  100% {
    border-radius: 30% 70% 70% 30% / 30% 52% 48% 70%;
  }
  10% {
    border-radius: 50% 50% 20% 80% / 25% 80% 20% 75%;
  }

  20% {
    border-radius: 67% 33% 47% 53% / 37% 20% 80% 63%;
  }

  30% {
    border-radius: 39% 61% 47% 53% / 37% 40% 60% 63%;
  }

  40% {
    border-radius: 39% 61% 82% 18% / 74% 40% 60% 26%;
  }

  50% {
    border-radius: 100%;
  }

  60% {
    border-radius: 50% 50% 53% 47% / 72% 69% 31% 28%;
  }

  70% {
    border-radius: 50% 50% 53% 47% / 26% 22% 78% 74%;
  }

  80% {
    border-radius: 50% 50% 53% 47% / 26% 69% 31% 74%;
  }

  90% {
    border-radius: 20% 80% 20% 80% / 20% 80% 20% 80%;
  }
}
</style>
