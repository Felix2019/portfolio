<template>
  <div class="bg-slate-100">
    <router-view></router-view>
  </div>
</template>

<script setup>
import "./firebase_config";
</script>

<style>
@font-face {
  font-family: "Readex Pro";
  src: url("./assets/fonts/ReadexPro-Regular.woff2") format("woff2");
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
