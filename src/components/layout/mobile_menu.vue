<template>
  <transition
    enter-active-class="animate__animated animate__fadeIn animate__faster"
    leave-active-class="animate__animated animate__fadeOut animate__faster"
  >
    <div
      v-if="store.showMenu"
      class="w-full fixed top-14 z-20 bg-slate-100 shadow md:hidden"
    >
      <ul>
        <!-- projects btn -->
        <li>
          <button
            @click="scrollToProjects"
            name="projects-button"
            aria-label="projects-button"
            class="flex flex-row items-center space-x-6 px-5 py-2"
          >
            <Lottie
              height="14"
              width="14"
              url="https://assets8.lottiefiles.com/private_files/lf30_obidsi0t.json"
            />
            <h2 class="text-lg font-bold">Projects</h2>
          </button>
        </li>

        <!-- design btn -->
        <li>
          <button
            @click="scrollToDesign"
            name="design-button"
            aria-label="design-button"
            class="flex flex-row items-center space-x-6 px-5 py-2"
          >
            <Lottie
              height="14"
              width="14"
              url="https://assets4.lottiefiles.com/packages/lf20_51hxjnkl.json"
            />
            <h2 class="text-lg font-bold">UI/UX</h2>
          </button>
        </li>

        <!-- stats btn -->
        <li>
          <button
            @click="scrollToStats"
            name="stats-button"
            aria-label="stats-button"
            class="flex flex-row items-center space-x-6 px-5 py-2"
          >
            <Lottie
              height="14"
              width="14"
              url="https://assets7.lottiefiles.com/private_files/lf30_rysgr4xj.json"
            />
            <h2 class="text-lg font-bold">Stats</h2>
          </button>
        </li>

        <!-- contact btn -->
        <li>
          <button
            @click="scrollToContact"
            name="contact-button"
            aria-label="contact-button"
            class="flex flex-row items-center space-x-6 px-5 py-2"
          >
            <Lottie
              height="14"
              width="14"
              url="https://assets2.lottiefiles.com/datafiles/1M9HXKmPMfM2oet/data.json"
            />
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
