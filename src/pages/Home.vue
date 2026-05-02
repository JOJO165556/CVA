<script setup>
import ServiceCard from "../components/ServiceCard.vue";
import {
  Stethoscope,
  Motorbike,
  GraduationCap,
  MessageCircle,
  MapPin,
  Phone,
} from "lucide-vue-next";
</script>

<template>
  <div class="home">
    <section class="relative bg-white pt-16 pb-20 px-4">
      <div
        class="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12"
      >
        <div class="flex-1 space-y-6">
          <span
            class="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full font-semibold text-sm tracking-wide"
          >
            Le bien-être animal à Adidogomé
          </span>
          <h1
            class="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight"
          >
            Des soins <span class="text-green-600">experts</span> pour vos
            compagnons.
          </h1>
          <p class="text-lg text-gray-600 leading-relaxed">
            Consultations, urgences et déplacements à domicile. Nous
            accompagnons vos animaux avec passion et professionnalisme.
          </p>
          <div class="flex gap-4">
            <button
              class="bg-green-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-700 transition-all shadow-xl shadow-green-200"
            >
              Prendre rendez-vous
            </button>
            <button
              class="border border-gray-200 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition"
            >
              Découvrir nos services
            </button>
          </div>
        </div>

        <div class="flex-1 w-full">
          <div class="relative rounded-3xl overflow-hidden shadow-2xl">
            <div
              class="h-[450px] bg-gray-300 flex items-center justify-center text-gray-500"
            >
              [Image du Centre Vétérinaire]
            </div>
            <div
              class="absolute bottom-6 left-6 bg-white p-4 rounded-2xl shadow-lg border border-gray-100"
            >
              <p class="font-bold text-gray-900">Disponible 6j/7</p>
              <p class="text-sm text-gray-500">Déplacement rapide</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-6xl mx-auto py-20 px-4">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-extrabold text-gray-900">Nos expertises</h2>
        <p class="text-gray-600 mt-4">
          Des soins adaptés à chaque étape de la vie de vos animaux.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <ServiceCard
          title="Soins au centre"
          description="Consultations, diagnostics et traitements."
          :icon="Stethoscope"
        />

        <ServiceCard
          title="Déplacement à domicile"
          description="Une urgence ou un besoin de suivi ? Nous intervenons directement chez vous."
          :icon="Motorbike"
        />

        <ServiceCard
          title="Formations vétérinaires"
          description="Programmes de formation pour techniciens et initiation à l'élevage."
          :icon="GraduationCap"
        />
      </div>
    </section>
    <section class="bg-gray-900 py-20 px-4 rounded-t-[3rem] mt-20">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">
          Besoin d'une intervention urgente ?
        </h2>
        <p class="text-gray-400 mb-10 text-lg">
          Notre équipe est disponible pour répondre à vos questions et organiser
          vos soins à domicile à Adidogomé.
        </p>

        <div class="flex flex-col md:flex-row justify-center gap-6">
          <a
            href="https://wa.me/22890000000?text=Bonjour, je souhaite prendre rendez-vous."
            target="_blank"
            class="bg-green-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-600 transition flex items-center justify-center gap-2"
          >
            <MessageCircle :size="24" /> Contacter sur WhatsApp
          </a>

          <div
            class="flex flex-col md:flex-row items-center justify-center text-gray-300 gap-6 mt-6 md:mt-0"
          >
            <div class="flex items-center gap-2">
              <MapPin class="text-green-500" :size="20" />
              <span>Adidogomé, Boukarou</span>
            </div>
            <div class="flex items-center gap-2">
              <Phone class="text-green-500" :size="20" />
              <span>+228 90 00 00 00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
