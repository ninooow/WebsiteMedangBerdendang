/**
 * Composable: useSmoothScroll
 * Handles smooth scroll behavior and scroll tracking
 */

import { ref, onMounted, onUnmounted } from 'vue';

export function useSmoothScroll() {
  const scrollY = ref(0);
  const isScrolling = ref(false);
  let scrollTimeout;

  const handleScroll = () => {
    scrollY.value = window.scrollY;
    isScrolling.value = true;

    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      isScrolling.value = false;
    }, 150);
  };

  const scrollToElement = (element, offset = 80) => {
    if (!element) return;

    const elementPosition = element.offsetTop - offset;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth',
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToId = (id) => {
    const element = document.getElementById(id);
    if (element) {
      scrollToElement(element);
    }
  };

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
    clearTimeout(scrollTimeout);
  });

  return {
    scrollY,
    isScrolling,
    scrollToElement,
    scrollToTop,
    scrollToId,
  };
}

export default useSmoothScroll;
