<script setup>
import {
  MessageCircle,
  Phone,
  ExternalLink,
  ArrowRight,
  MapPin,
} from "lucide-vue-next";

import cvaFacadeImg from "../assets/images/cva.webp";
import serviceConsultationImg from "../assets/images/service-consultation.webp";
import serviceVaccineImg from "../assets/images/service-vaccine.webp";
import serviceSurgeryImg from "../assets/images/service-surgery.webp";
import serviceLivestockImg from "../assets/images/service-livestock.webp";
import ServiceCard from "../components/ServiceCard.vue";
import { CLINIC_INFO, buildWhatsAppUrl } from "../data/pharmacy";

const generalWhatsAppUrl = buildWhatsAppUrl();

const services = [
  {
    title: "Consultations & soins",
    description:
      "Examen clinique, diagnostic et suivi médical pour animaux de compagnie.",
    image: serviceConsultationImg,
    accent: "green",
    items: [
      "Consultations générales",
      "Suivi des parasites, tiques et infections",
      "Soins de la peau et du pelage",
    ],
  },
  {
    title: "Vaccination & prévention",
    description:
      "Calendriers vaccinaux et déparasitage adaptés à chaque animal.",
    image: serviceVaccineImg,
    accent: "green",
    items: [
      "Vaccin antirabique (Rabisin)",
      "CHPPiL (Carré, parvovirose, lepto)",
      "Vermifugation régulière",
    ],
  },
  {
    title: "Opérations & autopsie",
    description:
      "Interventions chirurgicales courantes et examens post-mortem à visée diagnostique.",
    image: serviceSurgeryImg,
    accent: "amber",
    items: [
      "Opérations courantes",
      "Autopsie à visée diagnostique",
      "Suivi post-opératoire",
    ],
  },
  {
    title: "Conseils aux éleveurs",
    description:
      "Accompagnement sanitaire pour sécuriser et pérenniser vos élevages.",
    image: serviceLivestockImg,
    accent: "amber",
    items: [
      "Volailles et maladies aviaires",
      "Caprins, ovins et bovins",
      "Plans de prévention et hygiène",
    ],
  },
];

const pillars = [
  {
    number: "01",
    title: "Approche de proximité",
    text: "Un accueil direct à Adidogomé, à l'écoute des familles comme des éleveurs professionnels.",
  },
  {
    number: "02",
    title: "Diagnostic rigoureux",
    text: "Chaque prise en charge repose sur l'examen clinique pour proposer un traitement adapté.",
  },
  {
    number: "03",
    title: "Suivi dans la durée",
    text: "Des conseils clairs en prévention, hygiène et calendrier sanitaire pour éviter les rechutes.",
  },
];
</script>

<template>
  <div class="overflow-x-clip">
    <!-- HERO -->
    <section
      id="accueil"
      class="bg-gradient-to-b from-white via-[#FAFAF7] to-[#F2EFE8]/60 pt-10 pb-16 sm:pt-14 sm:pb-20"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 space-y-6">
            <h1
              class="text-4xl sm:text-5xl xl:text-[52px] font-extrabold text-[#10241A] leading-[1.12] tracking-tight"
            >
              Soins vétérinaires à
              <span class="text-[#146C43]">Adidogomé</span>.
            </h1>

            <p class="text-base sm:text-lg text-[#4A5952] leading-relaxed max-w-xl">
              Une clinique attentive et accessible pour veiller sur la santé de
              vos compagnons et la vitalité de vos élevages.
            </p>

            <div class="flex flex-col sm:flex-row gap-3.5 pt-1">
              <a
                href="#contact"
                class="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#146C43] hover:bg-[#0F5132] text-white font-bold text-sm sm:text-base transition shadow-lg shadow-[#146C43]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
              >
                <span>Prendre rendez-vous</span>
                <ArrowRight :size="17" aria-hidden="true" />
              </a>

              <a
                href="#services"
                class="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white hover:bg-[#F2EFE8] text-[#17201B] border border-[#D8D4C7] font-bold text-sm sm:text-base transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146C43]"
              >
                <span>Nos services</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div
              class="rounded-[2rem] overflow-hidden shadow-[0_24px_60px_-24px_rgba(15,81,50,0.28)] border border-white"
            >
              <img
                :src="cvaFacadeImg"
                alt="Photo du centre"
                fetchpriority="high"
                decoding="async"
                class="w-full h-[300px] sm:h-[390px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- À PROPOS -->
    <section
      id="a-propos"
      class="py-16 sm:py-20 bg-white border-y border-[#E7E5DC]"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div class="lg:col-span-5 space-y-5">
            <span class="inline-block text-xs font-bold uppercase tracking-wider text-[#146C43]">
              À propos
            </span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-[#10241A]">
              Le Centre Vétérinaire d'Adidogomé
            </h2>

            <p class="text-base text-[#4A5952] leading-relaxed">
              Établissement dirigé par
              <strong class="text-[#17201B]">{{ CLINIC_INFO.doctor }}</strong>,
              implanté pour offrir un accompagnement fiable et humain aux
              propriétaires d'animaux et aux éleveurs de la zone.
            </p>

            <div class="flex items-start gap-2.5 p-4 rounded-2xl bg-[#FAFAF7] border border-[#E7E5DC] text-sm text-[#37433D]">
              <MapPin :size="18" class="text-[#146C43] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {{ CLINIC_INFO.address }},
                {{ CLINIC_INFO.landmark.toLowerCase() }}.
              </span>
            </div>
          </div>

          <div class="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            <article
              v-for="pillar in pillars"
              :key="pillar.number"
              class="p-5 rounded-2xl bg-[#FAFAF7] border border-[#E7E5DC] flex flex-col gap-2"
            >
              <span class="font-display font-extrabold text-sm text-[#146C43]">
                {{ pillar.number }}
              </span>
              <h3 class="font-display font-bold text-base text-[#17201B]">
                {{ pillar.title }}
              </h3>
              <p class="text-sm text-[#4A5952] leading-relaxed">
                {{ pillar.text }}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section id="services" class="py-16 sm:py-20 bg-[#FAFAF7]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10 sm:mb-12">
          <span class="inline-block text-xs font-bold uppercase tracking-wider text-[#146C43] mb-2">
            Nos services
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-[#10241A]">
            Ce que nous prenons en charge
          </h2>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <ServiceCard
            v-for="service in services"
            :key="service.title"
            :title="service.title"
            :description="service.description"
            :items="service.items"
            :image="service.image"
            :accent="service.accent"
          />
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="bg-[#0D2B1D] py-16 sm:py-20 text-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white">
          Nous contacter
        </h2>
        <p class="text-base text-[#C6D8CE] max-w-xl mx-auto">
          Appelez directement le centre, écrivez sur WhatsApp ou ouvrez
          l'itinéraire pour venir sur place.
        </p>

        <div class="flex flex-col sm:flex-row justify-center gap-4 pt-2">
          <a
            :href="CLINIC_INFO.phoneHref"
            class="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-white text-[#0D2B1D] hover:bg-[#F2EFE8] font-extrabold text-base transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone :size="19" aria-hidden="true" />
            <span>{{ CLINIC_INFO.phoneDisplay }}</span>
          </a>

          <a
            :href="generalWhatsAppUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ouvrir WhatsApp (nouvel onglet)"
            class="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-[#072613] font-extrabold text-base transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <MessageCircle :size="20" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            :href="CLINIC_INFO.mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ouvrir Google Maps (nouvel onglet)"
            class="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-base transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ExternalLink :size="18" aria-hidden="true" />
            <span>Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
