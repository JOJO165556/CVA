<script setup>
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
</script>

<template>
  <div class="min-h-screen flex flex-col bg-cva-cream text-cva-ink">
    <a
      href="#contenu"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-cva-green focus:text-white focus:text-sm focus:font-semibold"
    >
      Aller au contenu principal
    </a>
    <Navbar />
    <main id="contenu" class="flex-1">
      <router-view />
    </main>
    <Footer />
  </div>
</template>
