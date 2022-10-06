<template>
  <div class="space-y-6 my-20 md:space-y-12">
    <!-- header -->
    <div class="flex flex-row items-center justify-between space-x-6 p-8">
      <span>
        <h1
          class="mb-1 text-4xl font-extrabold leading-none text-gray-900 lg:text-5xl xl:text-6xl sm:mb-3"
        >
          UI/UX
        </h1>
        <h2 class="text-lg font-medium text-gray-500 sm:text-2xl">
          Get a view about all mobile/desktop Designs.
        </h2>
      </span>
      <Lottie
        height="32"
        width="32"
        url="https://assets8.lottiefiles.com/packages/lf20_e7lc9gxj.json"
      />
    </div>

    <!-- grid view -->
    <div
      class="grid grid-flow-row grid-cols-3 gap-8 m-8 md:gap-14 md:m-40 lg:m-56"
    >
      <div
        v-for="(item, index) in designs"
        :key="index"
        :class="[
          `${item.style} transition space-y-3
       `,
        ]"
      >
        <router-link
          :to="{
            name: 'Design',
            params: { project: item.storageRef },
          }"
        >
          <img
            :src="item.thumbnail"
            alt="design-thumbnail"
            :class="[
              `${item.style} rounded-xl object-cover shadow transition `,
            ]"
          />
        </router-link>

        <!-- <router-link
          :to="{
            name: 'Design',
            params: { project: item.storageRef },
          }"
          class="flex items-center justify-center px-3 py-2 leading-none rounded-xl bg-stone-800"
        >
          <h2 class="text-xs font-medium uppercase text-white">
            {{ item.title }}
          </h2>
        </router-link> -->
      </div>

      <!-- <div class="row-start-3 row-span-6 bg-red-300">01</div>
      <div class="row-start-1 row-span-4 bg-red-300">02</div>
      <div class="row-start-2 row-span-6 bg-red-300">03</div>
      <div class="row-start-7 row-span-4 bg-red-300">04</div>
      <div class="row-span-3 bg-red-300">05</div>
      <div class="row-span-2 bg-red-300">06</div> -->
    </div>

    <!--  horizontal scroll view -->
    <!-- <div class="flex overflow-x-scroll">
      <div class="flex flex-nowrap mx-8 space-x-12 py-2 md:space-x-20">
        <div v-for="(item, index) in designs" :key="index" class="w-64 space-y-6 md:w-60 bg-red-300">
          <img :src="item.thumbnail" alt="design-thumbnail" class="h-72 object-contain rounded-xl shadow" />

          <router-link :to="{
            name: 'Design',
            params: { project: item.title },
          }" class="flex items-center justify-center px-3 py-2 space-x-2 leading-none rounded-xl bg-stone-800">
            <h2 class="text-xs font-medium uppercase text-white">
              {{ item.title }}
            </h2>

            <Icon icon="mdi:arrow-right-thin" width="26" height="26" color="white" />
          </router-link>
        </div>
      </div>
    </div> -->
  </div>
</template>

<script setup>
import Lottie from "./lottie.vue";

const designs = [
  {
    id: 1,
    title: "Interview",
    storageRef: "interview",
    // thumbnail: new URL(assetPath + "/interview/feed.png", import.meta.url),
    thumbnail:
      "https://firebasestorage.googleapis.com/v0/b/portfolio-website-c1b78.appspot.com/o/interview%2Ffeed.png?alt=media&token=6a5e7c79-7729-44c1-907d-19e13adb66c0",
    style: "row-start-3 row-span-2",
  },
  {
    id: 2,
    title: "Ulna",
    storageRef: "ulna",
    thumbnail:
      "https://firebasestorage.googleapis.com/v0/b/portfolio-website-c1b78.appspot.com/o/ulna%2Fdashboard.jpeg?alt=media&token=8fae7dae-9631-4cfb-bcfc-313514684c7c",
    style: "row-start-1 row-span-3",
  },
  {
    id: 3,
    title: "Dashboard E-Commerce",
    storageRef: "dashboard-e-commerce",
    thumbnail:
      "https://firebasestorage.googleapis.com/v0/b/portfolio-website-c1b78.appspot.com/o/dashboard-e-commerce%2Fsign_in.jpeg?alt=media&token=c9ec4210-6c3c-4299-aa08-2d5c6e368a9b",
    style: "row-start-3 row-span-3",
  },
  {
    id: 4,
    title: "Schmuck Shop",
    storageRef: "schmuck-shop",
    thumbnail:
      "https://firebasestorage.googleapis.com/v0/b/portfolio-website-c1b78.appspot.com/o/schmuck-shop%2Fcart.jpeg?alt=media&token=b3de4cb9-0216-4ea9-95c9-c25a4f033793",
    style: "row-span-3",
  },
  {
    id: 5,
    title: "Cranarch Archiv",
    storageRef: "cranarch-archiv",
    thumbnail:
      "https://firebasestorage.googleapis.com/v0/b/portfolio-website-c1b78.appspot.com/o/cranarch-archiv%2Fwelcome.png?alt=media&token=932eda69-4155-4684-be3a-49b2b42263aa",
    style: "row-span-3",
  },
  {
    id: 6,
    title: "Screendesign",
    storageRef: "screendesign",
    thumbnail:
      "https://firebasestorage.googleapis.com/v0/b/portfolio-website-c1b78.appspot.com/o/screendesign%2FGesamtkomposition.png?alt=media&token=2e5e674c-3b99-493a-9e3a-3175f36d6ed4",
    style: "row-span-1",
  },
];
</script>
