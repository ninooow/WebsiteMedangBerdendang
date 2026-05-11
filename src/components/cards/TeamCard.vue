<template>
  <div class="team-card" @click="$emit('click')">
    <div class="card-image">
      <img
        :src="member.image"
        :alt="member.name"
        loading="lazy"
      />
      <div class="card-overlay"></div>
    </div>

    <div class="card-info">
      <h3 class="member-name">{{ member.name }}</h3>
      <p class="member-role">{{ member.role }}</p>
      <div class="member-social">
        <a href="#" class="social-icon">💼</a>
        <a href="#" class="social-icon">📸</a>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  member: {
    type: Object,
    required: true,
  },
});

defineEmits(['click']);
</script>

<style scoped>
.team-card {
  @apply group bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer;
}

.card-image {
  @apply relative w-full h-64 overflow-hidden;
}

.card-image img {
  @apply w-full h-full object-cover group-hover:scale-110 transition-transform duration-500;
}

.card-overlay {
  @apply absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300;
}

.card-info {
  @apply p-6 space-y-2;
}

.member-name {
  @apply text-lg font-bold text-gray-900;
}

.member-role {
  @apply text-sm font-semibold text-ocean-600;
}

.member-social {
  @apply flex gap-2 pt-2;
}

.social-icon {
  @apply text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300;
}

@media (max-width: 768px) {
  .card-image {
    @apply h-48;
  }

  .card-info {
    @apply p-4;
  }

  .member-name {
    @apply text-base;
  }

  .member-role {
    @apply text-xs;
  }
}
</style>
