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

      <section id="projects" class="px-8 scroll-mt-14">
        <Projects />
      </section>

      <section id="design" class="scroll-mt-14">
        <DesignSection />
      </section>

      <section id="stats" class="px-8 scroll-mt-14">
        <TopTrack />
      </section>

      <section id="contact" class="h-screen px-8 scroll-mt-14">
        <ContactForm />
      </section>
    </div>

    <Footer />
  </div>
</template>

<script setup>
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
</script>
