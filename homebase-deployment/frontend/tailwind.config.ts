// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm Minimalism Palette
        cream: {
          DEFAULT: '#FDFCF8',
          50: '#FFFFFF',
          100: '#FDFCF8',
          200: '#FAF8F0',
          300: '#F7F4E8',
        },
        sage: {
          DEFAULT: '#8B9D83',
          50: '#E8EBE6',
          100: '#D4DBD0',
          200: '#B8C4B1',
          300: '#9CAD92',
          400: '#8B9D83',
          500: '#748569',
          600: '#5D6D53',
          700: '#46523E',
          800: '#2F3729',
        },
        charcoal: {
          DEFAULT: '#2D2D2D',
          50: '#E5E5E5',
          100: '#CCCCCC',
          200: '#999999',
          300: '#666666',
          400: '#4A4A4A',
          500: '#2D2D2D',
          600: '#242424',
          700: '#1A1A1A',
          800: '#111111',
        },
        // Accent color options
        dustyRose: {
          DEFAULT: '#D4A5A5',
          light: '#E8D0D0',
          dark: '#B88888',
        },
        olive: {
          DEFAULT: '#A8B897',
          light: '#C9D4BC',
          dark: '#8A9C77',
        },
        skyBlue: {
          DEFAULT: '#A7C7E7',
          light: '#D0E3F3',
          dark: '#7BA8D1',
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.05)',
        'soft-lg': '0 4px 16px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
