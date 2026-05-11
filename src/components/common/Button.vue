<template>
  <button
    :class="[
      'btn',
      `btn-${variant}`,
      `btn-${size}`,
      {
        'btn-loading': loading,
        'opacity-50 cursor-not-allowed': disabled,
      },
    ]"
    :disabled="disabled || loading"
    @click="$emit('click')"
  >
    <span v-if="!loading" class="flex items-center gap-2">
      <slot />
    </span>
    <span v-else class="flex items-center gap-2">
      <svg
        class="animate-spin h-5 w-5"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      {{ loadingText }}
    </span>
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline', 'ghost'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value),
  },
  disabled: Boolean,
  loading: Boolean,
  loadingText: {
    type: String,
    default: 'Loading...',
  },
});

defineEmits(['click']);
</script>

<style scoped>
.btn {
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s ease;
  outline: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: inherit;
  border: none;
}

.btn:focus { box-shadow: 0 0 0 3px rgba(2,132,199,0.08), 0 0 0 2px #0284C7; }

/* Variants */
.btn-primary { background: #0284C7; color: #fff; box-shadow: 0 4px 12px rgba(2,132,199,0.16); }
.btn-primary:hover { background: #0b83b5; box-shadow: 0 8px 20px rgba(2,132,199,0.24); }

.btn-secondary { background: #fef1d7; color: #1f2937; }
.btn-secondary:hover { background: #fbbf24; }

.btn-outline { border: 2px solid #0284C7; color: #0284C7; }
.btn-outline:hover { background: rgba(6,182,212,0.04); }

.btn-ghost { color: #0284C7; }
.btn-ghost:hover { background: rgba(6,182,212,0.04); }

/* Sizes */
.btn-sm { padding: 0.375rem 0.75rem; font-size: 0.875rem; }
.btn-md { padding: 0.625rem 1rem; font-size: 1rem; }
.btn-lg { padding: 0.75rem 1.5rem; font-size: 1.125rem; }
.btn-xl { padding: 1rem 2rem; font-size: 1.25rem; }

/* Loading state */
.btn-loading { opacity: 0.75; }
</style>

