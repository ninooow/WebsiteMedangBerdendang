<template>
  <section id="galeri" class="gallery-section section-padding bg-gray-50">
    <div class="max-w-container container-fluid">
      <SectionTitle
        title="Galeri Dokumentasi"
        subtitle="Momen Bermakna"
        description="Koleksi momen-momen berharga dari perjalanan KKN-PPM di Pulau Medang."
      />

      <!-- Masonry Gallery -->
      <div class="masonry-gallery">
        <div
          v-for="(image, index) in galleryImages"
          :key="index"
          class="gallery-item"
          :class="`gallery-item-${(index % 4) + 1}`"
          @click="selectedImage = image"
        >
          <img :src="image.src" :alt="image.alt" loading="lazy" />
          <div class="gallery-overlay">
            <p class="gallery-caption">{{ image.alt }}</p>
          </div>
        </div>
      </div>

      <!-- Lightbox -->
      <Teleport to="body">
        <Transition name="fade">
          <div v-if="selectedImage" class="lightbox-overlay" @click="selectedImage = null">
            <button class="lightbox-close" @click="selectedImage = null">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <img :src="selectedImage.src" :alt="selectedImage.alt" class="lightbox-image" />
          </div>
        </Transition>
      </Teleport>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import SectionTitle from '@/components/common/SectionTitle.vue';

const selectedImage = ref(null);

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop', alt: 'Rapat Tim KKN' },
  { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=600&fit=crop', alt: 'Workshop Komunitas' },
  { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=400&fit=crop', alt: 'Pantai Pulau Medang' },
  { src: 'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=600&h=400&fit=crop', alt: 'Kegiatan Sosial' },
  { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop', alt: 'Pelatihan Masyarakat' },
  { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=600&fit=crop', alt: 'Gotong Royong' },
  { src: 'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=600&h=400&fit=crop', alt: 'Dampak Program' },
  { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop', alt: 'Dokumentasi Lapangan' },
];
</script>

<style scoped>
.gallery-section {
  @apply bg-gray-50;
}

.masonry-gallery {
  @apply grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-max;
}

.gallery-item {
  @apply relative overflow-hidden rounded-xl cursor-pointer group;
}

.gallery-item-1,
.gallery-item-3 {
  @apply col-span-1 row-span-2;
}

.gallery-item-2,
.gallery-item-4 {
  @apply col-span-1 row-span-1;
}

@media (max-width: 768px) {
  .gallery-item-1,
  .gallery-item-3 {
    @apply col-span-1 row-span-1;
  }
}

.gallery-item img {
  @apply w-full h-full object-cover group-hover:scale-110 transition-transform duration-500;
  aspect-ratio: 1;
}

.gallery-item-1 img,
.gallery-item-3 img {
  aspect-ratio: 1;
}

.gallery-overlay {
  @apply absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4;
}

.gallery-caption {
  @apply text-white text-sm font-medium;
}

/* Lightbox */
.lightbox-overlay {
  @apply fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4;
}

.lightbox-close {
  @apply absolute top-4 right-4 text-white hover:bg-white/20 p-2 rounded-lg transition-colors;
}

.lightbox-image {
  @apply max-w-4xl max-h-[90vh] rounded-lg;
}

.fade-enter-active,
.fade-leave-active {
  @apply transition-opacity duration-300;
}

.fade-enter-from,
.fade-leave-to {
  @apply opacity-0;
}
</style>
