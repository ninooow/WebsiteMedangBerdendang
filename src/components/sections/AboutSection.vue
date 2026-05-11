<template>
  <section id="tentang" class="about-section section-padding">
    <div class="max-w-container container-fluid">
      <!-- Section Title -->
      <SectionTitle
        title="Tentang Medang Berdendang"
        subtitle="Kolaborasi untuk Pemberdayaan"
        description="Kami hadir sebagai jembatan antara akademisi, masyarakat, dan pemerintah untuk menciptakan perubahan berkelanjutan."
      />

      <!-- Main Content - Split Layout -->
      <div class="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
        <!-- Image -->
        <div class="about-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=600&h=600&fit=crop"
            alt="Komunitas Pulau Medang"
            class="about-image"
          />
          <div class="image-decorations">
            <div class="decoration decoration-1"></div>
            <div class="decoration decoration-2"></div>
          </div>
        </div>

        <!-- Content -->
        <div class="about-content space-y-6">
          <div class="space-y-4">
            <h3 class="text-3xl font-display font-bold text-gray-900">
              Pemberdayaan Melalui Kolaborasi
            </h3>
            <p class="text-lg text-gray-600 leading-relaxed">
              KKN-PPM UGM Medang Berdendang 2026 adalah program kolaboratif yang menggabungkan
              kekuatan mahasiswa, akademisi, dan komunitas lokal untuk menciptakan dampak sosial
              yang berkelanjutan di Pulau Medang, Sumbawa.
            </p>
          </div>

          <!-- Keywords -->
          <div class="keywords-grid">
            <div v-for="keyword in keywords" :key="keyword" class="keyword-item">
              <div class="keyword-icon">{{ getKeywordIcon(keyword) }}</div>
              <span class="keyword-text">{{ keyword }}</span>
            </div>
          </div>

          <!-- Stats -->
          <div class="about-stats">
            <div class="stat-item">
              <div class="stat-value">15+</div>
              <div class="stat-label">Tahun Pengalaman Dosen</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">100+</div>
              <div class="stat-label">Mahasiswa Terlibat</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">3000+</div>
              <div class="stat-label">Warga Terberdayakan</div>
            </div>
          </div>

          <!-- CTA -->
          <div class="pt-4">
            <Button variant="primary" size="lg">
              Pelajari Lebih Lanjut
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from '@/components/common/SectionTitle.vue';
import Button from '@/components/common/Button.vue';

const keywords = ['Pemberdayaan', 'Kolaborasi', 'Inovasi', 'Keberlanjutan', 'Potensi Lokal'];

const getKeywordIcon = (keyword) => {
  const icons = {
    Pemberdayaan: '💪',
    Kolaborasi: '🤝',
    Inovasi: '💡',
    Keberlanjutan: '♻️',
    'Potensi Lokal': '🌱',
  };
  return icons[keyword] || '⭐';
};
</script>

<style scoped>
.about-section { background: #ffffff; }
.about-image-wrapper { position: relative; }
.about-image { width: 100%; height: auto; border-radius: 16px; box-shadow: 0 12px 40px rgba(2,6,23,0.08); object-fit: cover; }
.image-decorations { position: absolute; top: -2rem; right: -2rem; width: 10rem; height: 10rem; pointer-events: none; }
.decoration { position: absolute; border-radius: 9999px; opacity: 0.2; }
.decoration-1 { background: #06b6d4; width: 8rem; height: 8rem; }
.decoration-2 { background: #fbbf24; width: 6rem; height: 6rem; top: 3rem; left: 3rem; }
.keywords-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1rem; }
@media (min-width: 768px) { .keywords-grid { grid-template-columns: repeat(3,1fr); } }
.keyword-item { display:flex; align-items:center; gap: 0.75rem; padding: 0.75rem; border-radius: 8px; background: rgba(6,182,212,0.04); transition: background 0.2s ease; }
.keyword-item:hover { background: rgba(6,182,212,0.08); }
.keyword-icon { font-size: 1.25rem; }
.keyword-text { font-weight: 500; color: #334155; font-size: 0.875rem; }
.about-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 1rem; padding-top: 1.5rem; padding-bottom: 1.5rem; border-top: 1px solid #e6e6e6; border-bottom: 1px solid #e6e6e6; }
.stat-item { text-align: center; }
.stat-value { font-size: 1.25rem; font-weight: 800; color: #0284C7; }
.stat-label { font-size: 0.875rem; color: #475569; margin-top: 0.25rem; }

@media (max-width: 768px) { .keywords-grid { grid-template-columns: repeat(2,1fr); } }
</style>
