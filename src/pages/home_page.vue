<template>
  <div>
    <AppBar />
    <MobileMenu />

    <div
      class="bg-gradient-to-b from-slate-100 to-slate-300"
      :class="{
        [`opacity-20 blur-sm transition ease-in-out`]: store.showMenu,
      }"
    >
      <section class="h-screen flex flex-col items-center justify-evenly px-8">
        <ProfileImage />
        <ProfileInfo />
        <LinkTree />
      </section>

      <section ref="projects" class="px-8">
        <Projects />
      </section>

      <section ref="design">
        <DesignSection />
      </section>

      <section ref="stats" class="px-8">
        <TopTrack />
      </section>

      <section ref="contact" class="h-screen px-8">
        <ContactForm />
      </section>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { ref, provide } from "vue";
import ProfileImage from "../components/profile_image.vue";
import ProfileInfo from "../components/profile_info.vue";
import LinkTree from "../components/link_tree.vue";
import AppBar from "../components/layout/app_bar.vue";
import MobileMenu from "../components/layout/mobile_menu.vue";
import Projects from "../components/projects.vue";
import ContactForm from "../components/contact_form.vue";
import Footer from "../components/layout/footer.vue";
import TopTrack from "../components/top_track.vue";
import DesignSection from "../components/design_section.vue";
import { useMainStore } from "../stores/main";

const store = useMainStore();

const design = ref();
const projects = ref();
const contact = ref();
const stats = ref();

// provide reactive values globally
provide("design", design);
provide("projects", projects);
provide("stats", stats);
provide("contact", contact);
</script>
