/** Values live as CSS variables in src/index.css so both themes share one set of class names. */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: { "3xl": "2000px" },
      fontFamily: {
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
      fontSize: {
        xs: ["0.75rem", "1rem"],
        sm: ["0.8125rem", "1.25rem"],
        base: ["0.875rem", "1.375rem"],
        lg: ["1rem", "1.5rem"],
        xl: ["1.25rem", "1.75rem"],
        "2xl": ["1.625rem", "2rem"],
      },
      colors: {
        page: "var(--page)",
        surface: "var(--surface)",
        sunken: "var(--sunken)",
        line: "var(--line)",
        control: "var(--control)",
        ink: {
          DEFAULT: "var(--ink)",
          2: "var(--ink-2)",
          3: "var(--ink-3)",
        },
        accent: "var(--accent)",
        danger: "var(--danger)",
        rail: {
          DEFAULT: "var(--rail)",
          raised: "var(--rail-raised)",
          line: "var(--rail-line)",
          ink: "var(--rail-ink)",
          2: "var(--rail-ink-2)",
        },
      },
    },
  },
  plugins: [],
};
