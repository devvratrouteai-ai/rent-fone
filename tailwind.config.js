/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // New Refined Theme Colors
        silk: '#F5F5F5',
        jetGray: '#1A1A1A',
        champagne: '#D4AF37',
        coral: '#EF7F73',
        alabaster: '#FFFFFF',
        ashGray: '#B0B0B0',
        coolGray: '#6B7280',
        
        // Legacy colors (keeping for compatibility)
        ivory: '#F5F5F5', // Map to silk
        charcoal: '#1A1A1A', // Map to jetGray
        pearl: '#FFFFFF', // Map to alabaster
        taupe: '#B0B0B0', // Map to ashGray
        beige: '#F5F5F5', // Map to silk
        maroon: '#D4AF37', // Map to champagne
        sunset: '#EF7F73', // Map to coral
        jetBlack: '#121212',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 4px 20px rgba(176, 176, 176, 0.15)',
        'luxury-lg': '0 8px 30px rgba(176, 176, 176, 0.2)',
        'glow': '0 0 20px rgba(212, 175, 55, 0.3)',
        'glow-lg': '0 0 30px rgba(212, 175, 55, 0.5)',
      },
    },
  },
  plugins: [],
}
