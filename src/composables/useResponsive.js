/**
 * Composable: useResponsive
 * Handles responsive breakpoint detection and mobile menu state
 */

import { ref, computed, onMounted, onUnmounted } from 'vue';

const breakpoints = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export function useResponsive() {
  const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 0);
  const mobileMenuOpen = ref(false);

  const isMobile = computed(() => windowWidth.value < breakpoints.md);
  const isTablet = computed(
    () => windowWidth.value >= breakpoints.md && windowWidth.value < breakpoints.lg
  );
  const isDesktop = computed(() => windowWidth.value >= breakpoints.lg);
  const isSmallScreen = computed(() => windowWidth.value < breakpoints.sm);

  const handleResize = () => {
    windowWidth.value = window.innerWidth;
    
    // Close mobile menu on resize to larger screen
    if (!isMobile.value) {
      mobileMenuOpen.value = false;
    }
  };

  const toggleMobileMenu = () => {
    mobileMenuOpen.value = !mobileMenuOpen.value;
  };

  const closeMobileMenu = () => {
    mobileMenuOpen.value = false;
  };

  onMounted(() => {
    window.addEventListener('resize', handleResize);
  });

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
  });

  return {
    windowWidth,
    isMobile,
    isTablet,
    isDesktop,
    isSmallScreen,
    mobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
  };
}

export default useResponsive;
