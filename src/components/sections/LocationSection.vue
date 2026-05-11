<template>
  <section id="lokasi" class="location-section section-padding">
    <div class="max-w-container container-fluid">
      <SectionTitle
        title="Lokasi KKN-PPM"
        subtitle="Pulau Medang, Sumbawa"
        description="Dua desa yang menjadi fokus pemberdayaan: Desa Bugis dengan tradisi maritim dan Desa Bajo dengan potensi agraris."
      />

      <!-- Villages Grid -->
      <div class="space-y-16">
        <div v-for="(village, index) in villages" :key="village.id" class="village-section">
          <!-- Split Layout Alternate -->
          <div :class="['village-layout', index % 2 === 1 && 'flex-row-reverse']">
            <!-- Image -->
            <div class="village-image-wrapper">
              <img
                :src="village.image"
                :alt="village.name"
                class="village-image"
              />
            </div>

            <!-- Content -->
            <div class="village-content">
              <h3 class="text-4xl font-display font-bold text-gray-900 mb-4">
                {{ village.name }}
              </h3>
              <p class="text-lg text-gray-600 leading-relaxed mb-6">
                {{ village.description }}
              </p>

              <!-- Key Stats -->
              <div class="village-stats">
                <div class="stat-item">
                  <div class="stat-label">Populasi</div>
                  <div class="stat-value">{{ village.population }} Warga</div>
                </div>
                <div class="stat-item">
                  <div class="stat-label">Budaya</div>
                  <div class="stat-value">{{ village.culture }}</div>
                </div>
              </div>

              <!-- Highlights -->
              <div class="village-highlights">
                <h4 class="font-semibold text-gray-900 mb-3">Keunggulan Lokal</h4>
                <div class="highlights-grid">
                  <span v-for="highlight in village.highlights" :key="highlight" class="highlight-tag">
                    {{ highlight }}
                  </span>
                </div>
              </div>

              <!-- Challenges & Potentials -->
              <div class="grid md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h4 class="font-semibold text-gray-900 mb-3">Tantangan</h4>
                  <ul class="space-y-2">
                    <li v-for="challenge in village.challenges" :key="challenge" class="challenge-item">
                      {{ challenge }}
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-3">Potensi</h4>
                  <ul class="space-y-2">
                    <li v-for="potential in village.potentials" :key="potential" class="potential-item">
                      {{ potential }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- Wave Separator -->
          <div v-if="index < villages.length - 1" class="wave-separator my-16">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path
                d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
                fill="currentColor"
                class="text-ocean-100"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { villages } from '@/data/locations';
import SectionTitle from '@/components/common/SectionTitle.vue';
</script>

<style scoped>
.location-section {
  @apply bg-white;
}

.village-layout {
  @apply grid md:grid-cols-2 gap-12 items-center;
}

.village-image-wrapper {
  @apply relative;
}

.village-image {
  @apply w-full h-auto rounded-2xl shadow-xl;
}

.village-content {
  @apply space-y-6;
}

.village-stats {
  @apply grid grid-cols-2 gap-4 py-6 px-4 bg-ocean-50 rounded-xl;
}

.stat-item {
  @apply text-center;
}

.stat-label {
  @apply text-xs uppercase tracking-wider text-ocean-600 font-semibold;
}

.stat-value {
  @apply text-lg font-bold text-gray-900 mt-1;
}

.village-highlights {
  @apply py-4;
}

.highlights-grid {
  @apply flex flex-wrap gap-2;
}

.highlight-tag {
  @apply inline-block px-3 py-2 bg-earth-beige text-gray-700 rounded-lg text-sm font-medium;
}

.challenge-item,
.potential-item {
  @apply text-gray-700 leading-relaxed flex items-start gap-2;
}

.challenge-item::before {
  content: '⚠️';
  @apply flex-shrink-0;
}

.potential-item::before {
  content: '⭐';
  @apply flex-shrink-0;
}

.wave-separator svg {
  @apply w-full opacity-30;
}

@media (max-width: 768px) {
  .village-layout {
    @apply grid-cols-1;
  }

  .village-layout.flex-row-reverse {
    @apply flex-row-none;
  }

  .village-content {
    @apply space-y-4;
  }
}
</style>
