<template>
  <section id="tim" class="team-section section-padding">
    <div class="max-w-container container-fluid">
      <SectionTitle
        title="Tim KKN-PPM"
        subtitle="Kolaborator Perubahan"
        description="Mahasiswa, dosen, dan stakeholder yang berdedikasi untuk pemberdayaan masyarakat Pulau Medang."
      />

      <!-- Team Grid -->
      <div class="team-grid">
        <TeamCard
          v-for="member in teamMembers"
          :key="member.id"
          :member="member"
          @click="selectedMember = member"
        />
      </div>

      <!-- Team Modal -->
      <Teleport to="body">
        <Transition name="fade">
          <div v-if="selectedMember" class="modal-overlay" @click="selectedMember = null">
            <div class="modal-card" @click.stop>
              <button class="modal-close" @click="selectedMember = null">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <div class="modal-grid">
                <img :src="selectedMember.image" :alt="selectedMember.name" class="modal-image" />
                <div class="modal-content">
                  <h2 class="modal-name">{{ selectedMember.name }}</h2>
                  <p class="modal-role">{{ selectedMember.role }}</p>
                  <p class="modal-bio">{{ selectedMember.bio }}</p>
                  <div class="modal-footer">
                    <p class="modal-email">{{ selectedMember.email }}</p>
                    <div class="modal-social">
                      <a href="#" class="social-link">LinkedIn</a>
                      <a href="#" class="social-link">Instagram</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { teamMembers } from '@/data/team';
import SectionTitle from '@/components/common/SectionTitle.vue';
import TeamCard from '@/components/cards/TeamCard.vue';

const selectedMember = ref(null);
</script>

<style scoped>
.team-section {
  @apply bg-gray-50;
}

.team-grid {
  @apply grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8;
}

/* Modal */
.modal-overlay {
  @apply fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4;
  backdrop-filter: blur(4px);
}

.modal-card {
  @apply bg-white rounded-2xl shadow-2xl overflow-hidden max-w-2xl w-full;
}

.modal-close {
  @apply absolute top-4 right-4 z-10 p-2 hover:bg-gray-100 rounded-lg transition-colors;
}

.modal-grid {
  @apply grid md:grid-cols-2 gap-0 relative;
}

.modal-image {
  @apply w-full h-96 md:h-full object-cover;
}

.modal-content {
  @apply p-8 space-y-4;
}

.modal-name {
  @apply text-3xl font-display font-bold text-gray-900;
}

.modal-role {
  @apply text-ocean-600 font-semibold text-lg;
}

.modal-bio {
  @apply text-gray-700 leading-relaxed;
}

.modal-footer {
  @apply space-y-4 pt-4 border-t border-gray-200;
}

.modal-email {
  @apply text-sm text-gray-600;
}

.modal-social {
  @apply flex gap-3;
}

.social-link {
  @apply text-sm text-ocean-600 hover:text-ocean-700 font-medium;
}

.fade-enter-active,
.fade-leave-active {
  @apply transition-opacity duration-300;
}

.fade-enter-from,
.fade-leave-to {
  @apply opacity-0;
}

@media (max-width: 768px) {
  .modal-grid {
    @apply grid-cols-1;
  }

  .modal-image {
    @apply h-64;
  }
}
</style>
