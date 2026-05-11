<template>
  <div class="program-card">
    <div class="card-image">
      <img
        :src="program.image"
        :alt="program.title"
        loading="lazy"
      />
      <div class="card-overlay"></div>
    </div>

    <div class="card-content">
      <div class="card-header">
        <span class="card-icon">{{ program.icon }}</span>
        <h3 class="card-title">{{ program.title }}</h3>
      </div>

      <p class="card-description">{{ program.description }}</p>

      <div class="card-footer">
        <Badge variant="primary" size="sm">{{ program.category }}</Badge>
        <button class="card-cta" @click="$emit('click')">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </button>
      </div>

      <div class="card-sdgs">
        <span v-for="sdgId in program.sdgs" :key="sdgId" class="sdg-badge">
          SDG {{ sdgId }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import Badge from '@/components/common/Badge.vue';

defineProps({
  program: {
    type: Object,
    required: true,
  },
});

defineEmits(['click']);
</script>

<style scoped>
.program-card {
  @apply group bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-2;
}

.card-image {
  @apply relative w-full h-48 overflow-hidden;
}

.card-image img {
  @apply w-full h-full object-cover group-hover:scale-110 transition-transform duration-500;
}

.card-overlay {
  @apply absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300;
}

.card-content {
  @apply p-6 space-y-4;
}

.card-header {
  @apply flex items-center gap-3;
}

.card-icon {
  @apply text-3xl;
}

.card-title {
  @apply text-xl font-bold text-gray-900;
}

.card-description {
  @apply text-sm text-gray-600 leading-relaxed line-clamp-3;
}

.card-footer {
  @apply flex items-center justify-between;
}

.card-cta {
  @apply w-10 h-10 flex-center rounded-full bg-ocean-100 text-ocean-600 hover:bg-ocean-600 hover:text-white transition-all duration-300;
}

.card-sdgs {
  @apply flex flex-wrap gap-2 pt-2;
}

.sdg-badge {
  @apply inline-block px-2 py-1 bg-ocean-50 text-ocean-700 text-xs font-semibold rounded;
}

@media (max-width: 768px) {
  .card-image {
    @apply h-40;
  }

  .card-content {
    @apply p-4;
  }

  .card-title {
    @apply text-lg;
  }

  .card-description {
    @apply text-xs;
  }
}
</style>
