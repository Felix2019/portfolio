<template>
  <transition
    enter-active-class="animate__animated animate__fadeIn animate__faster"
    leave-active-class="animate__animated animate__fadeOut animate__faster"
  >
    <nav
      v-if="store.showMenu"
      class="w-full fixed flex items-center justify-center top-14 px-8 py-3 z-20 bg-slate-100 shadow-sm md:hidden"
    >
      <ul class="flex flex-col items-center">
        <li v-for="section in sections" :key="section.id">
          <button @click="navigate(section.id)" class="py-3.5">
            <span class="text-lg font-bold">{{ section.label }}</span>
          </button>
        </li>
      </ul>
    </nav>
  </transition>
</template>

<script setup>
import { useMainStore } from "../../stores/main";
import { sections, scrollToSection } from "../../navigation";

const store = useMainStore();

const navigate = (id) => {
  store.toggleMenu();
  scrollToSection(id);
};
</script>
