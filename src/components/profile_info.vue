<template>
  <div class="flex flex-col items-center space-y-6 md:space-y-8">
    <p class="greeting text-lg text-gray-500 md:text-xl">Hi, I'm</p>

    <!-- name: letters contract into place -->
    <h1 class="name text-center text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
      Felix Günthner
    </h1>

    <!-- roles: typed, deleted and typed again in a loop -->
    <p
      class="terminal flex items-center whitespace-nowrap px-4 py-3 font-mono text-sm text-white sm:px-5 sm:text-base bg-stone-800 rounded-xl shadow-lg md:text-xl"
    >
      <span class="sr-only">{{ roles.join(" and ") }}</span>
      <!-- fixed width (monospace) so the card doesn't resize while typing -->
      <span aria-hidden="true" class="inline-block" :style="{ minWidth: `${longest}ch` }"
        >{{ typedRole }}<span
          class="cursor ml-0.5 inline-block w-[0.6em] h-[1.2em] align-text-bottom bg-orange-400"
      /></span>
    </p>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

const roles = ["Full Stack Engineer", "Video Producer"];
// +1 for the cursor
const longest = Math.max(...roles.map((role) => role.length)) + 1;

const TYPE_DELAY = () => 55 + Math.random() * 60; // slightly irregular, like real typing
const DELETE_DELAY = 35;
const HOLD_TYPED = 2200; // how long a finished role stays visible
const HOLD_EMPTY = 400;

const typedRole = ref("");
let timer = null;

onMounted(() => {
  // without motion: just swap the roles
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let index = 0;
    typedRole.value = roles[0];
    timer = setInterval(() => {
      index = (index + 1) % roles.length;
      typedRole.value = roles[index];
    }, 3500);
    return;
  }

  let index = 0;
  let deleting = false;

  const step = () => {
    const role = roles[index];
    if (!deleting) {
      typedRole.value = role.slice(0, typedRole.value.length + 1);
      if (typedRole.value === role) {
        deleting = true;
        timer = setTimeout(step, HOLD_TYPED);
      } else {
        timer = setTimeout(step, TYPE_DELAY());
      }
    } else {
      typedRole.value = typedRole.value.slice(0, -1);
      if (typedRole.value === "") {
        deleting = false;
        index = (index + 1) % roles.length;
        timer = setTimeout(step, HOLD_EMPTY);
      } else {
        timer = setTimeout(step, DELETE_DELAY);
      }
    }
  };

  // start once the name has appeared
  timer = setTimeout(step, 1000);
});

onBeforeUnmount(() => {
  clearTimeout(timer);
  clearInterval(timer);
});
</script>

<style scoped>
.name {
  animation: tracking-in 1s cubic-bezier(0.22, 1, 0.36, 1) both;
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
