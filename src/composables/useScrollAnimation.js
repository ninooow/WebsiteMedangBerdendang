/**
 * Composable: useScrollAnimation
 * Handles scroll-triggered animations using GSAP and Intersection Observer
 */

import { ref, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation() {
  const elementsToAnimate = ref([]);

  const registerElement = (el, options = {}) => {
    const {
      animation = 'fadeUp',
      duration = 0.8,
      stagger = 0.1,
      delay = 0,
      trigger = null,
      markers = false,
    } = options;

    if (!el) return;

    const animationConfig = {
      fadeUp: {
        initial: { opacity: 0, y: 30 },
        to: { opacity: 1, y: 0, duration },
      },
      fadeDown: {
        initial: { opacity: 0, y: -30 },
        to: { opacity: 1, y: 0, duration },
      },
      fadeLeft: {
        initial: { opacity: 0, x: -30 },
        to: { opacity: 1, x: 0, duration },
      },
      fadeRight: {
        initial: { opacity: 0, x: 30 },
        to: { opacity: 1, x: 0, duration },
      },
      scale: {
        initial: { opacity: 0, scale: 0.8 },
        to: { opacity: 1, scale: 1, duration },
      },
    };

    const config = animationConfig[animation] || animationConfig.fadeUp;

    gsap.set(el, config.initial);

    ScrollTrigger.create({
      trigger: trigger || el,
      onEnter: () => {
        gsap.to(el, {
          ...config.to,
          delay,
          stagger,
        });
      },
      markers,
      once: true,
    });

    elementsToAnimate.value.push(el);
  };

  const createStaggerAnimation = (container, childSelector, options = {}) => {
    const {
      animation = 'fadeUp',
      duration = 0.6,
      stagger = 0.1,
    } = options;

    if (!container) return;

    const children = container.querySelectorAll(childSelector);
    children.forEach((child, index) => {
      registerElement(child, {
        animation,
        duration,
        stagger: index * stagger,
      });
    });
  };

  const createParallax = (element, speed = 0.5) => {
    if (!element) return;

    gsap.set(element, { willChange: 'transform' });

    ScrollTrigger.create({
      onUpdate: (self) => {
        gsap.to(element, {
          y: gsap.getProperty(window, 'scrollY') * speed,
          overwrite: 'auto',
        });
      },
    });
  };

  const killAnimations = () => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };

  onUnmounted(() => {
    killAnimations();
  });

  return {
    registerElement,
    createStaggerAnimation,
    createParallax,
    killAnimations,
  };
}

export default useScrollAnimation;
