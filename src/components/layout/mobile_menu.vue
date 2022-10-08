<template>
  <transition
    enter-active-class="animate__animated animate__fadeIn animate__faster"
    leave-active-class="animate__animated animate__fadeOut animate__faster"
  >
    <div
      v-if="store.showMenu"
      class="w-full fixed flex items-center justify-center top-14 px-8 py-3 z-20 bg-slate-100 shadow md:hidden"
    >
      <ul class="flex flex-col items-center">
        <!-- projects btn -->
        <li>
          <button
            @click="scrollToProjects"
            name="projects-button"
            aria-label="projects-button"
            class="py-3.5"
          >
            <h2 class="text-lg font-bold">Projects</h2>
          </button>
        </li>

        <!-- design btn -->
        <li>
          <button
            @click="scrollToDesign"
            name="design-button"
            aria-label="design-button"
            class="py-3.5"
          >
            <h2 class="text-lg font-bold">UI/UX</h2>
          </button>
        </li>

        <!-- stats btn -->
        <li>
          <button
            @click="scrollToStats"
            name="stats-button"
            aria-label="stats-button"
            class="py-3.5"
          >
            <h2 class="text-lg font-bold">Stats</h2>
          </button>
        </li>

        <!-- contact btn -->
        <li>
          <button
            @click="scrollToContact"
            name="contact-button"
            aria-label="contact-button"
            class="py-3.5"
          >
            <h2 class="text-lg font-bold">Contact</h2>
          </button>
        </li>
      </ul>
    </div>
  </transition>
</template>
<script setup>
import { inject } from "vue";
import { useMainStore } from "../../stores/main";
import Lottie from "../lottie.vue";

const store = useMainStore();

// inject reactive value
const design = inject("design");
const projects = inject("projects");
const stats = inject("stats");
const contact = inject("contact");

const scrollToProjects = () => {
  store.toggleMenu();
  projects.value.scrollIntoView(true);
};

const scrollToDesign = () => {
  store.toggleMenu();
  design.value.scrollIntoView(true);
};

const scrollToStats = () => {
  store.toggleMenu();
  stats.value.scrollIntoView(true);
};

const scrollToContact = () => {
  store.toggleMenu();
  contact.value.scrollIntoView(true);
};
</script>
