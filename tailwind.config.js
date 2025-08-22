// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        olc: {
          bg: '#fdfaf6',          // fond ivoire
          primary: '#d6a574',     // terracotta douce
          accent: '#f7c59f',      // pêche pastel
          text: '#4b3f2f',        // brun chaud
          muted: '#e8ded5',       // beige clair
        },
      },
    },
  },
  plugins: [],
};
