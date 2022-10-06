<template>
  <button @click="share" name="share-button" aria-label="share-button">
    <Icon icon="mdi:share-variant-outline" width="26" height="26" />
  </button>
</template>
<script setup>
import { Icon } from "@iconify/vue";

const props = defineProps({
  title: String,
  url: String,
});

const share = () => {
  if (navigator.share)
    navigator
      .share({
        title: props.title,
        url: props.url,
      })
      .catch((e) => console.log(e));
};
</script>
