<template>
  <header
    class="sticky w-full top-0 h-14 z-20 flex flex-row items-center justify-between px-5 shadow bg-slate-100"
  >
    <div class="flex flex-row items-center space-x-1">
      <h2 class="text-lg font-bold">Hey</h2>
      <span>&#128075</span>
    </div>

    <!-- mobile app bar -->
    <div class="flex flex-row space-x-6 md:hidden">
      <ShareButton
        title="Felix Günthner - Full Stack Developer."
        url="https://felixguenthner.com"
      />

      <button @click="store.toggleMenu()" aria-label="menu-button">
        <Icon icon="heroicons-solid:menu-alt-3" width="26" height="26" />
      </button>
    </div>

    <!-- tablet/desktop app bar -->
    <div class="hidden md:flex flex-row space-x-6">
      <!-- projects btn -->
      <button
        @click="scrollToProjects"
        name="projects-button"
        aria-label="projects-button"
        class="flex flex-row space-x-2.5"
      >
        <span class="text-lg font-bold">Projects</span>
      </button>

      <!-- design btn -->
      <button
        @click="scrollToDesign"
        name="design-button"
        aria-label="design-button"
      >
        <span class="text-lg font-bold">UI/UX</span>
      </button>

      <!-- stats btn -->
      <button
        @click="scrollToStats"
        name="stats-button"
        aria-label="stats-button"
        class="flex flex-row space-x-2.5"
      >
        <span class="text-lg font-bold">Stats</span>
      </button>

      <!-- contact btn -->
      <button
        @click="scrollToContact"
        name="contact-button"
        aria-label="contact-button"
        class="flex flex-row space-x-2.5"
      >
        <span class="text-lg font-bold">Contact</span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { inject } from "vue";
import { useMainStore } from "../../stores/main";
import ShareButton from "../share_button.vue";

const store = useMainStore();

// inject reactive value
const design = inject("design");
const projects = inject("projects");
const stats = inject("stats");
const contact = inject("contact");

const scrollToDesign = () => design.value.scrollIntoView(true);
const scrollToProjects = () => projects.value.scrollIntoView(true);
const scrollToStats = () => stats.value.scrollIntoView(true);
const scrollToContact = () => contact.value.scrollIntoView(true);
</script>
