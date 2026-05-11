<template>
  <section id="filosofi" class="philosophy-section section-padding bg-white">
    <div class="max-w-container container-fluid">
      <SectionTitle
        title="Filosofi Logo Medang Berdendang"
        subtitle="Makna Setiap Elemen"
        description="Setiap bagian logo mencerminkan nilai-nilai pemberdayaan, kolaborasi, dan optimisme dalam perjalanan kami."
      />

      <!-- Philosophy Cards Grid -->
      <div class="philosophy-grid">
        <PhilosophyCard
          v-for="philosophy in logoPhilosophy"
          :key="philosophy.id"
          :philosophy="philosophy"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { logoPhilosophy } from '@/data/locations';
import SectionTitle from '@/components/common/SectionTitle.vue';
import PhilosophyCard from '@/components/cards/PhilosophyCard.vue';
</script>

<style scoped>
.philosophy-section {
  @apply bg-white;
}

.philosophy-grid {
  @apply grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8;
}
</style>
