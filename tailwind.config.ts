import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vegas: {
          gold: '#FFD700',
          red: '#DC143C',
          darkRed: '#8B0000',
          purple: '#4B0082',
          black: '#1a1a2e',
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      animation: {
        'spin-reel': 'spinReel 0.1s linear infinite',
        'spin-slow': 'spinReel 0.15s linear infinite',
        'spin-slower': 'spinReel 0.2s linear infinite',
        'pulse-gold': 'pulseGold 0.5s ease-in-out infinite',
        'bounce-in': 'bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'shimmer': 'shimmer 2s linear infinite',
        'flash': 'flash 0.3s ease-in-out 3',
      },
      keyframes: {
        spinReel: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-100%)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px #FFD700, 0 0 40px #FFD700' },
          '50%': { boxShadow: '0 0 40px #FFD700, 0 0 80px #FFD700' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        flash: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
      },
      backgroundImage: {
        'vegas-gradient': 'linear-gradient(135deg, #1a1a2e 0%, #4B0082 50%, #1a1a2e 100%)',
        'gold-shimmer': 'linear-gradient(90deg, transparent, rgba(255,215,0,0.4), transparent)',
      },
    },
  },
  plugins: [],
};

export default config;
