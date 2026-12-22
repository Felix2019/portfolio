<template>
  <div class="space-y-14">
    <div v-reveal:left>
      <h1
        class="mb-1 text-4xl font-extrabold leading-none text-gray-900 lg:text-5xl xl:text-6xl sm:mb-3"
      >
        Experience
      </h1>
      <h2 class="text-lg font-medium text-gray-500 sm:text-2xl">
        Where I have worked so far.
      </h2>
    </div>

    <!-- timeline -->
    <ol class="relative ml-3 border-l-2 border-slate-400/60">
      <li
        v-for="(station, index) in experience"
        :key="index"
        v-reveal="index * 120"
        class="mb-10 ml-8 last:mb-0"
      >
        <!-- timeline dot -->
        <span
          class="absolute -left-[9px] mt-6 h-4 w-4 rounded-full border-2 border-slate-100"
          :class="station.end ? 'bg-slate-500' : 'bg-slate-800'"
        ></span>

        <div class="p-5 bg-white shadow-sm rounded-xl">
          <time class="text-sm font-medium uppercase text-gray-400">
            {{ station.start }} – {{ station.end ?? "Present" }}
          </time>
          <h3 class="mt-1 text-base font-bold sm:text-lg md:text-xl">
            {{ station.role }}
          </h3>
          <p class="text-sm font-medium text-gray-600">
            {{ station.company }}
            <span v-if="station.location" class="text-gray-400">
              · {{ station.location }}
            </span>
          </p>
          <p v-if="station.description" class="mt-3 text-sm text-gray-500">
            {{ station.description }}
          </p>

          <!-- tech chips -->
          <div v-if="station.tags?.length" class="mt-4 flex flex-row flex-wrap">
            <div
              v-for="(tag, tagIndex) in station.tags"
              :key="tagIndex"
              class="bg-slate-800 px-3 py-1.5 mr-2 my-1 leading-none rounded-full text-xs font-medium uppercase text-white"
            >
              <span>{{ tag }}</span>
            </div>
          </div>
        </div>
      </li>
    </ol>
  </div>
</template>

<script setup>
// Same order as LinkedIn: current positions first. Leave `end` empty for current ones.
const experience = [
  {
    role: "Junior Frontend Engineer",
    company: "Kaufland e-commerce",
    location: "Cologne · Hybrid",
    start: "Aug 2025",
    end: null,
    description: "Frontend development for the online marketplace kaufland.de.",
    tags: ["Vue", "TypeScript"],
  },
  {
    role: "Founder",
    company: "Turtlelab",
    location: "Cologne · On-site",
    start: "Mar 2021",
    end: null,
    description:
      "My own studio. Among other things I built flutter_web_xr, a Flutter plugin for augmented reality experiences in Flutter web apps.",
    tags: ["Flutter", "Figma"],
  },
  {
    role: "Junior Software Engineer",
    company: "MoovIT GmbH",
    location: "Cologne · Hybrid",
    start: "Dec 2023",
    end: "May 2025",
    description: "Worked on helmut.cloud.",
    tags: ["TypeScript", "Nuxt"],
  },
];
</script>
