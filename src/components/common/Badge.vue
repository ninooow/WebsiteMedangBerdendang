<template>
  <span
    :class="[
      'badge',
      `badge-${variant}`,
      `badge-${size}`,
    ]"
  >
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'success', 'warning', 'error', 'info'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
});
</script>

<style scoped>
.badge {
  @apply inline-flex items-center font-semibold rounded-full;
}

/* Variants */
.badge-primary {
  @apply bg-ocean-100 text-ocean-700;
}

.badge-success {
  @apply bg-green-100 text-green-700;
}

.badge-warning {
  @apply bg-amber-100 text-amber-700;
}

.badge-error {
  @apply bg-red-100 text-red-700;
}

.badge-info {
  @apply bg-blue-100 text-blue-700;
}

/* Sizes */
.badge-sm {
  @apply px-2 py-1 text-xs;
}

.badge-md {
  @apply px-3 py-1.5 text-sm;
}

.badge-lg {
  @apply px-4 py-2 text-base;
}
</style>
