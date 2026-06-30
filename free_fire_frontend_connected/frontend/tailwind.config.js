/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gaming: {
          black: "#0b0b0f",
          dark: "#12121a",
          darker: "#1c1c28",
          card: "#171721",
          purple: "#7c3aed",
          neonPurple: "#a855f7",
          neonCyan: "#00f0ff",
          gold: "#eab308",
          neonGold: "#facc15",
          gray: "#9ca3af",
          lightGray: "#e5e7eb",
        }
      },
      boxShadow: {
        'neon-purple': '0 0 15px rgba(168, 85, 247, 0.45)',
        'neon-cyan': '0 0 15px rgba(0, 240, 255, 0.45)',
        'neon-gold': '0 0 15px rgba(234, 179, 8, 0.45)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'gaming-gradient': 'linear-gradient(to bottom right, #0b0b0f, #12121a, #1a1a24)',
        'neon-gradient': 'linear-gradient(135deg, #a855f7 0%, #00f0ff 100%)',
        'gold-gradient': 'linear-gradient(135deg, #eab308 0%, #facc15 100%)',
      }
    },
  },
  plugins: [],
}

