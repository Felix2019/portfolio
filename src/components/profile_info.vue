<template>
  <div class="flex flex-col items-center space-y-6 md:space-y-8">
    <p class="greeting text-lg text-gray-500 md:text-xl">Hi, I'm</p>

    <!-- name: letters contract into place, gradient flows through them -->
    <h1 class="name text-center text-5xl font-bold leading-tight sm:text-6xl md:text-7xl lg:text-8xl">
      Felix Günthner
    </h1>

    <!-- role: typed like a terminal command -->
    <p
      class="terminal flex items-center whitespace-nowrap px-4 py-3 font-mono text-sm text-white sm:px-5 sm:text-base bg-stone-800 rounded-xl shadow-lg md:text-xl"
    >
      <span class="sr-only">{{ role }}</span>
      <span class="mr-3 text-orange-400" aria-hidden="true">~ $</span>
      <span aria-hidden="true">{{ typedRole }}</span>
      <span class="cursor ml-0.5 inline-block w-[0.6em] h-[1.2em] bg-orange-400" aria-hidden="true" />
    </p>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

const role = "Full Stack Engineer";

const typedRole = ref("");
let timer = null;

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typedRole.value = role;
    return;
  }
  // start typing once the name has appeared, with a slightly irregular rhythm
  let i = 0;
  const type = () => {
    typedRole.value = role.slice(0, ++i);
    if (i < role.length) timer = setTimeout(type, 55 + Math.random() * 60);
  };
  timer = setTimeout(type, 1000);
});

onBeforeUnmount(() => clearTimeout(timer));
</script>

<style scoped>
/* same colors as the blobs around the profile image */
.name {
  background: linear-gradient(90deg, #f97316, #f43f5e, #fbbf24, #f97316);
  background-size: 300% 100%;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  animation:
    tracking-in 1s cubic-bezier(0.22, 1, 0.36, 1) both,
    flow 8s linear infinite;
}

.greeting {
  animation: fade-in 0.6s ease-out both;
}

.terminal {
  animation: fade-in 0.6s ease-out 0.7s both;
}

.cursor {
  animation: blink 1s steps(1) infinite;
}

@keyframes tracking-in {
  from {
    letter-spacing: 0.6em;
    opacity: 0;
    filter: blur(12px);
  }
  40% {
    opacity: 0.6;
  }
  to {
    letter-spacing: normal;
    opacity: 1;
    filter: blur(0);
  }
}

@keyframes flow {
  to {
    background-position: 300% 0;
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .name,
  .greeting,
  .terminal,
  .cursor {
    animation: none;
  }
}
</style>
