<script setup>
import cvaLogo from "../assets/images/cva_logo.webp";
import { CLINIC_INFO } from "../data/pharmacy";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="bg-[#0A2217] text-[#B8C9BF] border-t border-white/10">
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
    >
      <div class="flex items-center gap-3">
        <img
          :src="cvaLogo"
          alt="Logo CVA"
          class="w-8 h-8 rounded-full object-cover ring-1 ring-[#F4C430]/50"
        />
        <strong class="text-white">{{ CLINIC_INFO.name }}</strong>
      </div>

      <span>© {{ year }} {{ CLINIC_INFO.shortName }}</span>
    </div>
  </footer>
</template>
