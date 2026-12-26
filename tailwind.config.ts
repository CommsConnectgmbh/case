import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0A',
        surface: '#111111',
        primary: '#00C4FF',
        cta: '#FF6B35',
        muted: '#A0A0A0',
        hell: '#F5F4F2',
        tinte: '#171614',
        grau: '#57534D',
        griff: '#D3202B',
      },
      fontFamily: {
        heading: ['var(--font-space-grotesk)', 'Space Grotesk', 'sans-serif'],
        body: ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [
    // Querformat des Hero: Bild breit, Text links. Muss zur <source> in Hero.tsx passen.
    plugin(({ addVariant }) => {
      addVariant("quer", "@media (min-width: 1024px), (min-width: 640px) and (orientation: landscape)");
      addVariant("tablet-hoch", "@media (min-width: 640px) and (max-width: 1023.98px) and (orientation: portrait)");
    }),
  ],
};
export default config;
