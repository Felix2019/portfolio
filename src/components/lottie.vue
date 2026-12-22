<template>
  <!-- size is set by the parent via class, e.g. class="w-32 h-32" -->
  <div ref="container"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
// light build: SVG renderer only, without expression support (much smaller bundle)
import lottie from "lottie-web/build/player/lottie_light";

const props = defineProps({
  url: { type: String, required: true },
});

const container = ref(null);
let animation = null;

onMounted(() => {
  animation = lottie.loadAnimation({
    container: container.value,
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: props.url,
  });
});

onBeforeUnmount(() => animation?.destroy());
</script>
