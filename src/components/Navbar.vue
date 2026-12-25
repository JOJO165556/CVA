<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { Menu, X, MessageCircle } from "lucide-vue-next";
import cvaLogo from "../assets/images/cva_logo.webp";
import { buildWhatsAppUrl } from "../data/pharmacy";

const isOpen = ref(false);

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#a-propos" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const whatsappHref = buildWhatsAppUrl();

function onKeyDown(e) {
  if (e.key === "Escape" && isOpen.value) {
    isOpen.value = false;
  }
}

onMounted(() => window.addEventListener("keydown", onKeyDown));
onUnmounted(() => window.removeEventListener("keydown", onKeyDown));
</script>

<template>
  <header
    class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E7E5DC]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-[72px]">
        <a
          href="#accueil"
          class="flex items-center gap-3 group shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146C43]"
        >
          <img
            :src="cvaLogo"
            alt="Logo Centre Vétérinaire d'Adidogomé"
            width="44"
            height="44"
            class="w-11 h-11 rounded-full object-cover ring-2 ring-[#146C43]/20 group-hover:ring-[#146C43]/50 transition"
          />
          <span class="font-display font-extrabold text-[#0F5132] text-base sm:text-lg">
            C.V.A
          </span>
        </a>

        <nav
          aria-label="Navigation principale"
          class="hidden lg:flex items-center gap-7 text-sm font-medium text-[#37433D]"
        >
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="hover:text-[#146C43] transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#146C43]"
          >
            {{ link.label }}
          </a>
        </nav>

        <div class="hidden md:flex items-center">
          <a
            :href="whatsappHref"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Écrire sur WhatsApp (nouvel onglet)"
            class="inline-flex items-center gap-2 bg-[#146C43] hover:bg-[#0F5132] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition shadow-sm shadow-[#146C43]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
          >
            <MessageCircle :size="16" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          @click="isOpen = !isOpen"
          class="lg:hidden p-2 rounded-xl text-[#17201B] hover:bg-[#F2EFE8] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146C43]"
          :aria-label="isOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          :aria-expanded="isOpen"
          aria-controls="mobile-nav"
        >
          <X v-if="isOpen" :size="24" aria-hidden="true" />
          <Menu v-else :size="24" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav
      v-if="isOpen"
      id="mobile-nav"
      aria-label="Navigation mobile"
      class="lg:hidden border-t border-[#E7E5DC] bg-white px-4 py-4 space-y-1 shadow-lg"
    >
      <a
        v-for="link in navLinks"
        :key="link.href"
        :href="link.href"
        @click="isOpen = false"
        class="block px-4 py-2.5 rounded-xl text-[#17201B] font-medium hover:bg-[#E8F3EC] hover:text-[#0F5132] transition"
      >
        {{ link.label }}
      </a>
      <div class="pt-3 mt-2 border-t border-[#E7E5DC]">
        <a
          :href="whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#146C43] text-white font-semibold"
        >
          <MessageCircle :size="18" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  </header>
</template>
