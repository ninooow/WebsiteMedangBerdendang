<script setup>
import { onMounted } from 'vue';
import Navbar from '@/components/layouts/Navbar.vue';
import Footer from '@/components/layouts/Footer.vue';
import HeroSection from '@/components/sections/HeroSection.vue';
import AboutSection from '@/components/sections/AboutSection.vue';
import PhilosophySection from '@/components/sections/PhilosophySection.vue';
import LocationSection from '@/components/sections/LocationSection.vue';
import ProgramSection from '@/components/sections/ProgramSection.vue';
import GallerySection from '@/components/sections/GallerySection.vue';
import TimelineSection from '@/components/sections/TimelineSection.vue';
import TeamSection from '@/components/sections/TeamSection.vue';

onMounted(() => {
  // Add any global initialization here
  document.documentElement.style.scrollBehavior = 'smooth';
});
</script>

<template>
  <div id="app" class="min-h-screen flex flex-col bg-white">
    <!-- Navigation -->
    <Navbar />

    <!-- Main Content -->
    <main class="flex-1">
      <!-- Hero Section -->
      <HeroSection />

      <!-- About Section -->
      <AboutSection />

      <!-- Philosophy Section -->
      <PhilosophySection />

      <!-- Location Section -->
      <LocationSection />

      <!-- Program Section -->
      <ProgramSection />

      <!-- Gallery Section -->
      <GallerySection />

      <!-- Timeline Section -->
      <TimelineSection />

      <!-- Team Section -->
      <TeamSection />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<style scoped>
#app {
  @apply w-full;
}
</style>
