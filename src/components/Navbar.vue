<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { Menu, X, MessageCircle } from "lucide-vue-next";
import cvaLogo from "../assets/images/cva_logo.webp";
import { buildWhatsAppUrl } from "../data/clinic";

const isOpen = ref(false);

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#a-propos" },
  { label: "Services", href: "#services" },
  { label: "Produits", href: "#produits" },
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
    class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-cva-border"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-[72px]">
        <a
          href="#accueil"
          class="flex items-center gap-3 group shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cva-primary"
        >
          <img
            :src="cvaLogo"
            alt="Logo Centre Vétérinaire d'Adidogomé"
            width="44"
            height="44"
            class="w-11 h-11 rounded-full object-cover ring-2 ring-cva-primary/20 group-hover:ring-cva-primary/50 transition"
          />
          <span class="font-display font-extrabold text-cva-green text-base sm:text-lg">
            C.V.A
          </span>
        </a>

        <div class="hidden lg:flex items-center gap-8 ml-auto">
          <nav
            aria-label="Navigation principale"
            class="flex items-center gap-7 text-sm font-medium text-cva-body"
          >
            <a
              v-for="link in navLinks"
              :key="link.href"
              :href="link.href"
              class="hover:text-cva-primary transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cva-primary"
            >
              {{ link.label }}
            </a>
          </nav>

          <a
            :href="whatsappHref"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Écrire sur WhatsApp (nouvel onglet)"
            class="inline-flex items-center gap-2 bg-cva-primary hover:bg-cva-green text-white px-5 py-2.5 rounded-full text-sm font-semibold transition shadow-sm shadow-cva-primary/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cva-green"
          >
            <MessageCircle :size="16" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <div class="flex lg:hidden items-center gap-2">
          <a
            :href="whatsappHref"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Écrire sur WhatsApp (nouvel onglet)"
            class="hidden md:inline-flex items-center gap-2 bg-cva-primary hover:bg-cva-green text-white px-4 py-2 rounded-full text-sm font-semibold transition shadow-sm shadow-cva-primary/25"
          >
            <MessageCircle :size="16" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            @click="isOpen = !isOpen"
            class="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-cva-ink hover:bg-cva-sand transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cva-primary"
            :aria-label="isOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
            :aria-expanded="isOpen"
            aria-controls="mobile-nav"
          >
            <X v-if="isOpen" :size="24" aria-hidden="true" />
            <Menu v-else :size="24" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <nav
      v-if="isOpen"
      id="mobile-nav"
      aria-label="Navigation mobile"
      class="lg:hidden border-t border-cva-border bg-white px-4 py-4 space-y-1 shadow-lg"
    >
      <a
        v-for="link in navLinks"
        :key="link.href"
        :href="link.href"
        @click="isOpen = false"
        class="block px-4 py-3 rounded-xl text-cva-ink font-medium hover:bg-cva-sage hover:text-cva-green transition"
      >
        {{ link.label }}
      </a>
      <div class="pt-3 mt-2 border-t border-cva-border">
        <a
          :href="whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-cva-primary text-white font-semibold"
        >
          <MessageCircle :size="18" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  </header>
</template>
