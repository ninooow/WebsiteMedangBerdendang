// NOTE: Temporary fallback - Tailwind PostCSS adapter (@tailwindcss/postcss)
// could not be installed due to network restrictions. To let the dev server
// start while offline, use autoprefixer only. Revert to using Tailwind
// PostCSS plugin once `@tailwindcss/postcss` is installed.

export default {
  plugins: {
    autoprefixer: {},
  },
}
