<template>
  <div class="bg-slate-100">
    <router-view></router-view>
    <CookieBanner />
  </div>
</template>

<script setup>
import CookieBanner from "./components/cookie_banner.vue";
import { initConsent } from "./services/consent";

// loads Google Analytics only if the visitor accepted it earlier
initConsent();
</script>

<style>
@font-face {
  font-family: "Readex Pro";
  src: url("./assets/fonts/ReadexPro-Regular.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: "Readex Pro";
  src: url("./assets/fonts/ReadexPro-Bold.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
}

#app {
  font-family: "Readex Pro", sans-serif;
  -webkit-tap-highlight-color: transparent;
  -webkit-scrollbar: 0;
}

html {
  scroll-behavior: smooth;
}

::-webkit-scrollbar {
  display: none;
}
</style>
