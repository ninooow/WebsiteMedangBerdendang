/**
 * Composable: useIntersectionObserver
 * Handles lazy loading and scroll-triggered reveals
 */

import { onMounted, onUnmounted } from 'vue';

export function useIntersectionObserver() {
  let observers = [];

  const observeElement = (element, callback, options = {}) => {
    const {
      threshold = 0.1,
      rootMargin = '50px',
      once = true,
    } = options;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          callback(entry);
          if (once) {
            observer.unobserve(element);
          }
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);
    observers.push(observer);

    return observer;
  };

  const lazyLoadImage = (imageElement) => {
    if (!imageElement?.dataset?.src) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      },
      {
        rootMargin: '50px',
      }
    );

    observer.observe(imageElement);
    observers.push(observer);
  };

  const observeMultiple = (selector, callback) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el) => {
      observeElement(el, callback);
    });
  };

  const destroyObservers = () => {
    observers.forEach((observer) => {
      observer.disconnect();
    });
    observers = [];
  };

  onUnmounted(() => {
    destroyObservers();
  });

  return {
    observeElement,
    lazyLoadImage,
    observeMultiple,
    destroyObservers,
  };
}

export default useIntersectionObserver;
