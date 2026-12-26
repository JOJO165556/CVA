<script setup>
import cvaLogo from "../assets/images/cva_logo.webp";
import { CLINIC_INFO } from "../data/clinic";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="bg-cva-forest-deep text-cva-on-dark-muted border-t border-white/10">
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
    >
      <div class="flex items-center gap-3">
        <img
          :src="cvaLogo"
          alt="Logo CVA"
          width="32"
          height="32"
          class="w-8 h-8 rounded-full object-cover ring-1 ring-cva-gold/50"
        />
        <strong class="text-white">{{ CLINIC_INFO.name }}</strong>
      </div>

      <span>© {{ year }} {{ CLINIC_INFO.shortName }}</span>
    </div>
  </footer>
</template>
