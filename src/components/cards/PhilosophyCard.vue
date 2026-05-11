<template>
  <div class="philosophy-card" @click="expanded = !expanded">
    <div class="card-icon">{{ philosophy.icon }}</div>
    <h3 class="card-title">{{ philosophy.title }}</h3>

    <transition name="expand">
      <div v-if="expanded" class="card-expanded">
        <p class="expanded-description">{{ philosophy.description }}</p>
        <div class="expanded-meaning">
          <strong>Makna:</strong> {{ philosophy.meaning }}
        </div>
      </div>
    </transition>

    <p v-if="!expanded" class="card-teaser">{{ philosophy.description.substring(0, 60) }}...</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
  philosophy: {
    type: Object,
    required: true,
  },
});

const expanded = ref(false);
</script>

<style scoped>
.philosophy-card {
  @apply group relative p-6 md:p-8 rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-lg;
  background: linear-gradient(135deg, rgba(255,255,255,0.9), rgba(14,165,233,0.05));
  border: 2px solid rgba(14,165,233,0.1);
  @apply hover:border-ocean-300 hover:-translate-y-2;
}

.card-icon {
  @apply text-5xl md:text-6xl mb-4;
}

.card-title {
  @apply text-xl md:text-2xl font-bold text-gray-900 mb-3;
}

.card-teaser {
  @apply text-sm text-gray-600 leading-relaxed line-clamp-2;
}

.card-expanded {
  @apply space-y-4 mt-4 pt-4 border-t border-ocean-200;
}

.expanded-description {
  @apply text-gray-700 leading-relaxed;
}

.expanded-meaning {
  @apply text-sm bg-ocean-50 p-3 rounded-lg text-ocean-900;
}

.expand-enter-active,
.expand-leave-active {
  @apply transition-all duration-300;
}

.expand-enter-from,
.expand-leave-to {
  @apply opacity-0 -translate-y-2;
}

@media (max-width: 768px) {
  .philosophy-card {
    @apply p-4;
  }

  .card-icon {
    @apply text-4xl;
  }

  .card-title {
    @apply text-lg;
  }
}
</style>
