<template>
  <div :class="[`w-${props.width} h-${props.height}`]" ref="canvas"></div>
</template>

<script>
// :class="{ [`w-${percent}/12`]: show }"

import { ref, onMounted } from "vue";
import lottie from "lottie-web";
export default {
  props: {
    url: {
      type: String,
      required: true,
    },
    width: {
      type: String,
      required: true,
    },
    height: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    // reference in dom tree
    const canvas = ref(null);

    onMounted(() => {
      initLottie();
    });

    const initLottie = () =>
      lottie.loadAnimation({
        container: canvas.value,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: props.url,
      });

    return {
      canvas,
      props,
    };
  },
};
</script>
