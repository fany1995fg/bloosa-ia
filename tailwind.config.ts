import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Bloosa brand colors
        brand: {
          primary: "#6347F4",
          secondary: "#3BC641",
          buttons: "#1F1F1F",
          danger: "#F03D3D",
          warning: "#E09400",
          success: "#0BAA60",
          info: "#0084FF",
          bg: "#0B0B0C",
          "bg-2": "#111214",
          fg: "#ECECF1",
          "fg-2": "#B9BCC6",
          border: "#24252A",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      fontFamily: {
        sans: ["var(--font-general-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sf-pro-expanded)", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["3rem", { lineHeight: "3.5rem" }], // 48/56
        h1: ["2.5rem", { lineHeight: "3rem" }], // 40/48
        h2: ["2rem", { lineHeight: "2.5rem" }], // 32/40
        h3: ["1.5rem", { lineHeight: "2rem" }], // 24/32
        h4: ["1.25rem", { lineHeight: "1.75rem" }], // 20/28
        body: ["1rem", { lineHeight: "1.5rem" }], // 16/24
        small: ["0.875rem", { lineHeight: "1.25rem" }], // 14/20
        micro: ["0.75rem", { lineHeight: "1rem" }], // 12/16
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
