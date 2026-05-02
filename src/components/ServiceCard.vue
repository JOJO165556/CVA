<template>
  <div class="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-green-100 transition-all duration-300">
    <div class="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
      <component :is="icon" :size="32" stroke-width="1.5" />
    </div>
    
    <h3 class="text-xl font-bold text-gray-900 mb-3">{{ title }}</h3>
    <p class="text-gray-600 leading-relaxed mb-6">
      {{ description }}
    </p>

    <a href="#" class="inline-flex items-center text-green-700 font-semibold hover:underline">
      En savoir plus <span class="ml-2">→</span>
    </a>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  description: String,
  icon: Object 
});
</script>