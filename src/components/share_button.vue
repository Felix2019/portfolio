<template>
  <button @click="share" aria-label="Share this page" title="Share this page">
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
