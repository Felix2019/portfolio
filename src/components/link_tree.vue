<template>
  <div
    class="w-full whitespace-nowrap flex bg-white px-6 py-4 space-x-10 shadow-sm rounded-xl overflow-x-scroll md:justify-center lg:bg-transparent lg:shadow-none lg:space-x-14"
  >
    <a
      v-for="item in links"
      :key="item.link"
      :href="item.link"
      :aria-label="item.label"
      :title="item.label"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-block p-3 bg-slate-100 rounded-full shadow-xs md:hover:bg-slate-300"
    >
      <Icon :icon="item.icon" width="26" height="26" />
    </a>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";

const links = [
  { label: "GitHub", link: "https://github.com/Felix2019", icon: "mdi:github" },
  { label: "Instagram", link: "https://www.instagram.com/felixx.dev/", icon: "mdi:instagram" },
  {
    label: "YouTube",
    link: "https://www.youtube.com/channel/UCFYkuQhoBQjzn_vwhWay6bQ",
    icon: "ant-design:youtube-filled",
  },
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/felix-günthner-706b4b208/",
    icon: "mdi:linkedin",
  },
];
</script>
