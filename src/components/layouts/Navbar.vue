<template>
  <nav
    :class="[
      'navbar',
      {
        'navbar-scrolled': isScrolled,
        'navbar-menu-open': mobileMenuOpen,
      },
    ]"
  >
    <!-- Navbar Container -->
    <div class="navbar-container">
      <!-- Logo -->
      <router-link to="/" class="navbar-logo">
        <span class="logo-text">Medang</span>
        <span class="logo-subtext">Berdendang</span>
      </router-link>

      <!-- Desktop Navigation -->
      <ul class="navbar-menu">
        <li v-for="item in navItems" :key="item.id">
          <a
            :href="`#${item.id}`"
            :class="['nav-link', { active: activeSection === item.id }]"
            @click.prevent="scrollToSection(item.id)"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>

      <!-- Desktop CTA -->
      <div class="navbar-cta hidden md:flex gap-3">
        <Button variant="outline" size="sm"> Kontak </Button>
        <Button variant="primary" size="sm"> Ikuti </Button>
      </div>

      <!-- Mobile Menu Toggle -->
      <button class="mobile-menu-toggle md:hidden" @click="toggleMobileMenu">
        <svg
          v-if="!mobileMenuOpen"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide-down">
      <div v-if="mobileMenuOpen" class="mobile-menu">
        <ul class="mobile-menu-items">
          <li v-for="item in navItems" :key="item.id">
            <a
              :href="`#${item.id}`"
              class="mobile-nav-link"
              @click.prevent="scrollToSectionMobile(item.id)"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
        <div class="mobile-menu-cta">
          <Button variant="outline" size="md" class="w-full"> Kontak </Button>
          <Button variant="primary" size="md" class="w-full"> Ikuti </Button>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useResponsive } from '@/composables/useResponsive';
import { useSmoothScroll } from '@/composables/useSmoothScroll';
import Button from '@/components/common/Button.vue';

const { mobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useResponsive();
const { scrollToId, scrollY } = useSmoothScroll();

const isScrolled = ref(false);
const activeSection = ref('beranda');

const navItems = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'program', label: 'Program' },
  { id: 'lokasi', label: 'Lokasi' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'tim', label: 'Tim' },
];

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;

  // Update active section based on scroll position
  const sections = navItems.map((item) => item.id);
  for (const sectionId of sections) {
    const section = document.getElementById(sectionId);
    if (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 150 && rect.bottom >= 150) {
        activeSection.value = sectionId;
        break;
      }
    }
  }
};

const scrollToSection = (sectionId) => {
  scrollToId(sectionId);
};

const scrollToSectionMobile = (sectionId) => {
  scrollToSection(sectionId);
  closeMobileMenu();
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  transition: all 0.3s ease;
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(12, 74, 110, 0.95));
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.navbar.navbar-scrolled {
  box-shadow: 0 10px 30px rgba(2,6,23,0.25);
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.98), rgba(12, 74, 110, 0.98));
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px; /* h-16 */
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

@media (min-width: 768px) {
  .navbar-container { height: 80px; padding: 0 1.5rem; }
}

/* Logo */
.navbar-logo {
  display: flex;
  flex-direction: column;
  line-height: 1;
  color: #ffffff;
  font-weight: 700;
  font-size: 1rem;
  transition: opacity 0.2s ease;
}

.navbar-logo:hover { opacity: 0.8; }

.logo-text { color: #06b6d4; /* ocean-ish */ }
.logo-subtext { font-size: 0.75rem; color: rgba(255,255,255,0.8); }

/* Desktop Menu */
.navbar-menu { display: none; }
@media (min-width: 768px) {
  .navbar-menu { display: flex; gap: 0.25rem; align-items: center; }
}

.nav-link {
  padding: 0.5rem 1rem;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.nav-link:hover { background: rgba(255,255,255,0.08); }
.nav-link.active { background: #0284C7; color: #ffffff; }

/* CTA */
.navbar-cta { display: flex; gap: 0.75rem; }

/* Mobile Menu Toggle */
.mobile-menu-toggle {
  color: #ffffff;
  width: 2rem;
  height: 2rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}
.mobile-menu-toggle:hover { background: rgba(255,255,255,0.08); }
.mobile-menu-toggle svg { width: 1.25rem; height: 1.25rem; }

/* Mobile Menu */
.mobile-menu {
  display: block;
  background: linear-gradient(180deg, #04263b, #0a526e);
  border-top: 1px solid rgba(255,255,255,0.1);
  padding: 1rem;
}

.mobile-menu-items { margin-bottom: 1.5rem; }
.mobile-menu-items li { margin-bottom: 0.5rem; }
.mobile-nav-link {
  display: block;
  padding: 0.5rem 1rem;
  color: #ffffff;
  border-radius: 8px;
  font-size: 0.875rem;
}
.mobile-nav-link:hover { background: rgba(255,255,255,0.08); }

.mobile-menu-cta { display: flex; flex-direction: column; gap: 0.5rem; }

/* Transitions */
.slide-down-enter-active, .slide-down-leave-active { transition: all 0.3s ease; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-8px); }

/* Respect prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  .navbar, .mobile-menu, .slide-down-enter-active, .slide-down-leave-active { transition: none !important; }
}
</style>
