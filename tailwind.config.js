module.exports = {
  theme: {
    extend: {
      colors: {
        'market-earth': '#8B4513',
        'spice-saffron': '#FF9933',
        'fresh-mint': '#00B894',
        'golden-sand': '#F7DC6F',
        'indigo-night': '#2C3E50',
        'clay-light': '#EDBB99',
        'paper-white': '#FAF3E0',
        'charcoal': '#2D3436',
        'stone': '#636E72',
      },
      fontFamily: {
        'messiri': ['El Messiri', 'system-ui', 'sans-serif'],
        'plex': ['IBM Plex Sans Arabic', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-in': 'slide-in 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        },
      },
    },
  },
};
