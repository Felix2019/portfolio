<template>
  <transition
    enter-active-class="animate__animated animate__fadeInUp animate__faster"
    leave-active-class="animate__animated animate__fadeOutDown animate__faster"
  >
    <section
      v-if="showBanner"
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-text"
      class="fixed inset-x-4 bottom-4 z-30 mx-auto max-w-xl p-6 space-y-5 bg-white rounded-xl shadow-lg md:inset-x-auto md:right-6 md:bottom-6"
    >
      <div class="flex flex-row items-center space-x-3">
        <span aria-hidden="true" class="text-2xl">&#127850;</span>
        <h2 id="cookie-banner-title" class="text-lg font-bold text-gray-900">
          Cookies
        </h2>
      </div>

      <p id="cookie-banner-text" class="text-sm text-gray-500">
        I'd like to use Google Analytics to see how visitors use this site.
        It sets cookies and sends usage data to Google, also to the USA, and
        only runs if you accept. You can change your choice anytime via
        "Cookie settings" at the bottom of the page. More in the
        <router-link
          to="/privacy-policy"
          class="underline text-gray-900"
          >privacy policy</router-link
        >.
      </p>

      <div class="flex flex-col gap-3 sm:flex-row">
        <button
          class="flex-1 px-5 py-3 font-medium text-gray-900 bg-slate-100 rounded-lg hover:bg-slate-300"
          @click="setConsent(false)"
        >
          Decline
        </button>
        <button
          class="flex-1 px-5 py-3 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-800"
          @click="setConsent(true)"
        >
          Accept
        </button>
      </div>
    </section>
  </transition>
</template>

<script setup>
import { showBanner, setConsent } from "../services/consent";
</script>
