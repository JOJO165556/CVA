<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    default: () => [],
  },
  image: {
    type: String,
    required: true,
  },
  accent: {
    type: String,
    default: "green",
  },
});
</script>

<template>
  <article
    class="group flex flex-col bg-white rounded-3xl border border-cva-border overflow-hidden shadow-[0_4px_24px_-12px_rgba(15,81,50,0.08)] hover:border-cva-primary/35 hover:shadow-[0_14px_32px_-12px_rgba(15,81,50,0.16)] transition-all duration-300"
  >
    <div class="h-44 bg-cva-cream overflow-hidden border-b border-cva-border-soft">
      <img
        :src="image"
        :alt="title"
        loading="lazy"
        decoding="async"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
    </div>

    <div class="p-6 flex flex-col flex-1">
      <h3 class="text-lg font-bold text-cva-ink mb-2">{{ title }}</h3>
      <p class="text-sm leading-relaxed text-cva-muted mb-4">
        {{ description }}
      </p>

      <ul v-if="items.length" class="mt-auto space-y-1.5 pt-3 border-t border-cva-border-soft">
        <li
          v-for="item in items"
          :key="item"
          class="flex items-start gap-2 text-xs font-medium text-cva-body"
        >
          <span
            class="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
            :class="accent === 'amber' ? 'bg-cva-amber' : 'bg-cva-primary'"
            aria-hidden="true"
          />
          <span>{{ item }}</span>
        </li>
      </ul>
    </div>
  </article>
</template>
