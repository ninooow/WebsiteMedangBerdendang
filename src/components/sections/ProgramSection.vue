<template>
  <section id="program" class="program-section section-padding bg-gray-50">
    <div class="max-w-container container-fluid">
      <!-- Section Title -->
      <SectionTitle
        title="Program Kerja KKN-PPM"
        subtitle="Pemberdayaan Masyarakat"
        description="10 program terintegrasi yang dirancang untuk meningkatkan kualitas hidup dan pemberdayaan masyarakat Pulau Medang."
      />

      <!-- Category Filters -->
      <div class="program-filters">
        <button
          v-for="category in categories"
          :key="category.id"
          :class="['filter-btn', { active: activeCategory === category.id }]"
          @click="activeCategory = category.id"
        >
          <span class="filter-icon">{{ category.icon }}</span>
          {{ category.label }}
        </button>
      </div>

      <!-- Programs Grid -->
      <div class="programs-grid">
        <ProgramCard
          v-for="program in filteredPrograms"
          :key="program.id"
          :program="program"
          @click="selectProgram(program)"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { programs, categories } from '@/data/programs';
import SectionTitle from '@/components/common/SectionTitle.vue';
import ProgramCard from '@/components/cards/ProgramCard.vue';

const activeCategory = ref('all');
const selectedProgram = ref(null);

const filteredPrograms = computed(() => {
  if (activeCategory.value === 'all') {
    return programs;
  }
  return programs.filter((program) => program.category === activeCategory.value);
});

const selectProgram = (program) => {
  selectedProgram.value = program;
};
</script>

<style scoped>
.program-section { background: #f8fafc; }

.program-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 3rem;
  justify-content: center;
}

.filter-btn {
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  border: 2px solid transparent;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #fff;
  color: #374151;
}

.filter-btn:hover { background: rgba(6,182,212,0.04); color: #0284C7; }
.filter-btn.active { background: #0284C7; color: #fff; border-color: #0284C7; }
.filter-icon { font-size: 1rem; }
.programs-grid { display: grid; gap: 1.5rem; }
@media (min-width: 768px) { .programs-grid { grid-template-columns: repeat(2,1fr); } }
@media (min-width: 1024px) { .programs-grid { grid-template-columns: repeat(3,1fr); } }

.program-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 50; padding: 1rem; backdrop-filter: blur(4px); }
.program-modal { background: #fff; border-radius: 16px; box-shadow: 0 40px 80px rgba(2,6,23,0.18); max-width: 720px; width: 100%; max-height: 90vh; overflow-y: auto; }
.modal-close { position: absolute; top: 1rem; right: 1rem; z-index: 10; padding: 0.5rem; border-radius: 8px; transition: background 0.2s ease; }
.modal-close:hover { background: #f3f4f6; }
.modal-header { padding: 2rem; color: #fff; border-radius: 1rem 1rem 0 0; display: flex; align-items: center; gap: 1rem; }
.modal-icon { font-size: 3rem; }
.modal-title { font-size: 1.5rem; font-weight: 800; }
.modal-body { padding: 2rem; display: flex; flex-direction: column; gap: 1.5rem; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 768px) {
  .program-filters { gap: 0.5rem; }
  .filter-btn { padding: 0.375rem 0.75rem; font-size: 0.75rem; }
  .modal-header { padding: 1rem; flex-direction: column; text-align: center; }
  .modal-icon { font-size: 2rem; }
  .modal-title { font-size: 1.25rem; }
}
</style>
*** End Patch
