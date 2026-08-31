/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#fdfbf7',      // Warm Paper
        pencil: '#2d2d2d',     // Soft Pencil Black
        erased: '#e5e0d8',     // Old Paper / Erased Pencil
        marker: '#ff4d4d',     // Red Correction Marker
        ballpoint: '#2d5da1',  // Blue Ballpoint Pen
        postit: '#fff9c4',     // Post-it Yellow
      },
      fontFamily: {
        heading: ['"Kalam"', 'cursive'],
        body: ['"Patrick Hand"', 'cursive'],
      },
      boxShadow: {
        sketch: '4px 4px 0px 0px #2d2d2d',
        'sketch-lg': '8px 8px 0px 0px #2d2d2d',
        'sketch-sm': '2px 2px 0px 0px #2d2d2d',
        'sketch-soft': '3px 3px 0px 0px rgba(45, 45, 45, 0.1)',
      },
      keyframes: {
        gentleBounce: {
          '0%, 100%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%': { transform: 'translateY(-8px) rotate(3deg)' },
        },
      },
      animation: {
        'gentle-bounce': 'gentleBounce 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};