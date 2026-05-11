<template>
  <section id="beranda" class="hero">
    <!-- Background Image/Video with Overlay -->
    <div class="hero-background">
      <div class="hero-overlay"></div>
      <img
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=900&fit=crop"
        alt="Pulau Medang"
        class="hero-image"
      />
    </div>

    <!-- Hero Content -->
    <div class="hero-content">
      <!-- Floating Statistics -->
      <div class="hero-stats">
        <div v-for="stat in stats" :key="stat.id" class="stat-card animate-fade-up-delay-1">
          <div class="stat-number">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="hero-text-container">
        <h1 class="hero-headline animate-fade-up-delay-1">{{ headline }}</h1>
        <p class="hero-subheadline animate-fade-up-delay-2">
          {{ subheadline }}
        </p>

        <!-- CTA Buttons -->
        <div class="hero-cta animate-fade-up-delay-3">
          <Button variant="primary" size="lg" @click="scrollToProgram">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
            Jelajahi Program
          </Button>
          <Button variant="outline" size="lg" @click="scrollToAbout">
            Tentang Kami
          </Button>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="hero-scroll-indicator animate-bounce">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useSmoothScroll } from '@/composables/useSmoothScroll';
import Button from '@/components/common/Button.vue';

const { scrollToId } = useSmoothScroll();

const headline = 'Mengakar Bersama, Bertumbuh untuk Pulau Medang.';

const subheadline =
  'KKN-PPM UGM Medang Berdendang 2026 hadir sebagai ruang kolaborasi antara mahasiswa, masyarakat, dan pemerintah desa untuk mendorong kualitas layanan publik, penguatan ekonomi, pengembangan potensi lokal, serta inovasi berbasis pemberdayaan masyarakat.';

const stats = [
  { id: 1, value: '2', label: 'Desa' },
  { id: 2, value: '10', label: 'Program' },
  { id: 3, value: '3000+', label: 'Warga' },
  { id: 4, value: 'Sumbawa', label: 'Pulau Medang' },
];

const scrollToProgram = () => {
  scrollToId('program');
};

const scrollToAbout = () => {
  scrollToId('tentang');
};
</script>

<style scoped>
.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-background { position: absolute; inset: 0; }

.hero-overlay { position: absolute; inset: 0; z-index: 10; background: linear-gradient(180deg, rgba(2,6,23,0.5), rgba(2,6,23,0.6)); }

.hero-image { width: 100%; height: 100%; object-fit: cover; animation: heroZoom 20s ease-in-out infinite alternate; }

@keyframes heroZoom { from { transform: scale(1); } to { transform: scale(1.05); } }

.hero-content {
  position: relative;
  z-index: 20;
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  gap: 2rem;
}

.hero-stats { display: grid; grid-template-columns: repeat(2,1fr); gap: 1rem; position: absolute; top: 25%; left: 50%; transform: translateX(-50%); width: 90%; max-width: 500px; }
@media (min-width: 768px) { .hero-stats { grid-template-columns: repeat(4,1fr); top: 33%; } }

.stat-card { background: rgba(255,255,255,0.55); backdrop-filter: blur(6px); padding: 0.75rem; border-radius: 12px; text-align: center; }
.stat-number { font-size: 1.25rem; font-weight: 700; color: #06b6d4; }
.stat-label { font-size: 0.75rem; color: rgba(255,255,255,0.85); }

.hero-text-container { display:flex; flex-direction: column; align-items: center; justify-content: center; text-align:center; gap: 1.5rem; max-width: 800px; margin-top: 2rem; }
.hero-headline { font-size: 2.25rem; font-weight: 800; line-height: 1.05; color: #fff; text-shadow: 0 2px 10px rgba(0,0,0,0.3); }
@media (min-width: 768px) { .hero-headline { font-size: 3rem; } }
.hero-subheadline { font-size: 1.125rem; color: rgba(255,255,255,0.9); line-height: 1.6; text-shadow: 0 1px 5px rgba(0,0,0,0.3); }

.hero-cta { display:flex; flex-direction: column; gap:1rem; align-items:center; }
@media (min-width: 640px) { .hero-cta { flex-direction: row; } }

.hero-scroll-indicator { position: absolute; bottom: 2rem; color: #fff; opacity: 0.7; transition: opacity 0.2s ease; }
.hero-scroll-indicator:hover { opacity: 1; }

@media (max-width: 768px) {
  .hero { min-height: 80vh; }
  .hero-text-container { margin-top: 0; }
  .hero-headline { font-size: 1.75rem; }
  .hero-subheadline { font-size: 1rem; }
}

@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
.animate-bounce { animation: bounce 2s infinite; }
@keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

@media (prefers-reduced-motion: reduce) {
  .hero-image, .animate-bounce { animation: none !important; }
}
</style>
