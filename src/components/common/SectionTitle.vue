<template>
  <div class="section-title-wrapper">
    <div class="section-title-content">
      <span v-if="subtitle" class="subtitle">{{ subtitle }}</span>
      <h2 class="text-h2">{{ title }}</h2>
      <p v-if="description" class="description">{{ description }}</p>
    </div>
    <div v-if="$slots.default" class="section-title-actions">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>
.section-title-wrapper {
  @apply mb-12 md:mb-16;
}

.section-title-content {
  @apply space-y-4 mb-8;
}

.subtitle {
  @apply inline-block px-3 py-1 bg-ocean-100 text-ocean-700 rounded-full text-sm font-semibold uppercase tracking-wider;
}

.section-title-content h2 {
  @apply text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 leading-tight;
}

.description {
  @apply text-lg text-gray-600 max-w-2xl leading-relaxed;
}

.section-title-actions {
  @apply flex flex-wrap gap-3 md:gap-4;
}
</style>
