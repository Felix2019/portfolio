<template>
  <header class="sticky w-full top-0 h-14 z-20 flex flex-row items-center justify-between px-5 shadow-sm bg-slate-100">
    <div class="flex flex-row items-center space-x-1">
      <h2 class="text-lg font-bold">Hey</h2>
      <span>&#128075</span>
    </div>

    <!-- mobile app bar -->
    <div class="flex flex-row space-x-6 md:hidden">
      <ShareButton title="Felix Günthner | Full Stack Engineer" url="https://felixguenthner.com" />

      <button @click="store.toggleMenu()" :aria-label="store.showMenu ? 'Close menu' : 'Open menu'" :aria-expanded="store.showMenu">
        <Icon v-if="!store.showMenu" icon="heroicons-solid:menu-alt-3" width="26" height="26" />
        <Icon v-else icon="mdi:close" width="26" height="26" />
      </button>
    </div>

    <!-- tablet/desktop app bar -->
    <nav class="hidden md:flex flex-row space-x-6">
      <button v-for="section in sections" :key="section.id" @click="scrollToSection(section.id)">
        <span class="text-lg font-bold">{{ section.label }}</span>
      </button>
    </nav>
  </header>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { useMainStore } from "../../stores/main";
import { sections, scrollToSection } from "../../navigation";
import ShareButton from "../share_button.vue";

const store = useMainStore();
</script>
