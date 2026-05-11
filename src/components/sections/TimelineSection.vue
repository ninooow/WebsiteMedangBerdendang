<template>
  <section id="timeline" class="timeline-section section-padding bg-gradient-to-b from-ocean-50 to-white">
    <div class="max-w-container container-fluid">
      <SectionTitle
        title="Perjalanan KKN-PPM"
        subtitle="Roadmap Pemberdayaan"
        description="Lima fase strategis membawa perubahan berkelanjutan dari persiapan hingga evaluasi."
      />

      <!-- Timeline Container -->
      <div class="timeline-container">
        <div v-for="(event, index) in timelineEvents" :key="event.id" class="timeline-item">
          <!-- Timeline Connector -->
          <div v-if="index < timelineEvents.length - 1" class="timeline-connector"></div>

          <!-- Timeline Node -->
          <div class="timeline-node">
            <div :class="['node-icon', `bg-gradient-to-br ${event.color}`]">
              {{ event.icon }}
            </div>
          </div>

          <!-- Timeline Content -->
          <div class="timeline-content">
            <div class="content-card">
              <h3 class="content-title">{{ event.phase }}</h3>
              <p class="content-date">{{ event.date }}</p>
              <p class="content-description">{{ event.description }}</p>

              <!-- Activities List -->
              <ul class="activities-list">
                <li v-for="activity in event.activities" :key="activity">
                  {{ activity }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { timelineEvents } from '@/data/timeline';
import SectionTitle from '@/components/common/SectionTitle.vue';
</script>

<style scoped>
.timeline-section {
  @apply relative;
}

.timeline-container {
  @apply relative;
}

.timeline-item {
  @apply flex gap-8 md:gap-12 mb-12 last:mb-0 relative;
}

.timeline-connector {
  @apply absolute left-9 top-20 w-1 h-[calc(100%+2rem)] bg-gradient-to-b from-ocean-400 to-transparent;
}

.timeline-node {
  @apply flex-shrink-0;
}

.node-icon {
  @apply w-20 h-20 rounded-full flex items-center justify-center text-3xl shadow-lg relative z-10 bg-gradient-to-br from-ocean-400 to-ocean-600;
}

.timeline-content {
  @apply flex-1 pt-2;
}

.content-card {
  @apply bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow;
}

.content-title {
  @apply text-2xl font-display font-bold text-gray-900 mb-2;
}

.content-date {
  @apply text-sm font-semibold text-ocean-600 uppercase tracking-wider mb-3;
}

.content-description {
  @apply text-gray-700 leading-relaxed mb-4;
}

.activities-list {
  @apply space-y-2;
}

.activities-list li {
  @apply text-gray-600 flex items-start gap-2 text-sm;
}

.activities-list li::before {
  content: '✓';
  @apply text-earth-green font-bold flex-shrink-0;
}

@media (max-width: 768px) {
  .timeline-item {
    @apply gap-4;
  }

  .node-icon {
    @apply w-16 h-16 text-2xl;
  }

  .timeline-connector {
    @apply left-7;
  }

  .content-card {
    @apply p-4;
  }

  .content-title {
    @apply text-xl;
  }
}
</style>
