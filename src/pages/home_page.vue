<template>
  <div>
    <AppBar />
    <MobileMenu />

    <div
      class="bg-linear-to-b from-slate-100 to-slate-300"
      :class="{
        [`opacity-20 blur-xs transition ease-in-out`]: store.showMenu,
      }"
    >
      <section class="min-h-screen flex flex-col items-center justify-evenly gap-8 px-8 py-10">
        <ProfileImage />
        <ProfileInfo />
        <LinkTree />
      </section>

      <section id="projects" class="px-8 scroll-mt-14">
        <Projects />
      </section>

      <section id="experience" class="px-8 pt-28 scroll-mt-14">
        <Experience />
      </section>

      <section id="stats" class="px-8 pt-28 scroll-mt-14">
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
import Experience from "../components/experience.vue";
import ContactForm from "../components/contact_form.vue";
import Footer from "../components/layout/footer.vue";
import TopTrack from "../components/top_track.vue";
import { useMainStore } from "../stores/main";

const store = useMainStore();
</script>
