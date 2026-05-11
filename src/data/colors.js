/**
 * Design System - Color Palette
 * Tropical, Ocean-inspired, Warm, Empowering
 */

export const colorSystem = {
  // Primary - Tropical Ocean
  ocean: {
    50: '#F0F9FF',
    100: '#E0F2FE',
    200: '#BAE6FD',
    300: '#7DD3FC',
    400: '#0EA5E9', // Sky Blue
    500: '#06B6D4',
    600: '#0284C7', // Medium Ocean
    700: '#0369A1',
    800: '#075985',
    900: '#0C4A6E', // Deep Navy
  },

  // Secondary - Earth & Warmth
  earth: {
    green: '#10B981',    // Coconut Green
    yellow: '#FBBF24',   // Sunset Yellow
    beige: '#F5E6D3',    // Sand Beige
    orange: '#F97316',   // Warm Orange
  },

  // Utility - Neutral
  neutral: {
    white: '#FFFFFF',
    black: '#000000',
    gray: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#4B5563',
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
    },
  },

  // Semantic
  semantic: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#0EA5E9',
  },

  // Gradients
  gradients: {
    heroOverlay: 'linear-gradient(135deg, rgba(15, 23, 42, 0.85), rgba(12, 74, 110, 0.7))',
    sunsetWarm: 'linear-gradient(to bottom, #FBBF24, #F97316)',
    oceanToSky: 'linear-gradient(135deg, #0284C7, #0EA5E9)',
    cardGlass: 'linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))',
    warmToCool: 'linear-gradient(to right, #FBBF24, #10B981)',
  },
};

export default colorSystem;
