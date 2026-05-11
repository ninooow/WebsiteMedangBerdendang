/**
 * Design System - Typography Scale
 * Editorial, Modern, Premium, Readable
 */

export const typography = {
  fonts: {
    display: "'Clash Display', sans-serif",      // Headings (h1, h2)
    heading: "'Poppins', sans-serif",            // h3, h4, h5
    body: "'Inter', sans-serif",                 // Body text, UI
  },

  scale: {
    // Display - Hero Headlines
    h1: {
      size: 'clamp(2.5rem, 8vw, 4rem)',
      weight: 800,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
    },

    // Section Headers
    h2: {
      size: 'clamp(2rem, 6vw, 3rem)',
      weight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.015em',
    },

    h3: {
      size: 'clamp(1.5rem, 4vw, 2rem)',
      weight: 600,
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
    },

    // UI Headers
    h4: {
      size: '1.25rem',
      weight: 600,
      lineHeight: 1.4,
    },

    h5: {
      size: '1rem',
      weight: 600,
      lineHeight: 1.5,
    },

    // Body Text
    body: {
      large: {
        size: '1.125rem',
        weight: 400,
        lineHeight: 1.7,
      },
      base: {
        size: '1rem',
        weight: 400,
        lineHeight: 1.6,
      },
      small: {
        size: '0.875rem',
        weight: 400,
        lineHeight: 1.5,
      },
    },

    // Label & UI
    label: {
      size: '0.875rem',
      weight: 600,
      lineHeight: 1.5,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },

    caption: {
      size: '0.75rem',
      weight: 500,
      lineHeight: 1.5,
    },
  },
};

export default typography;
