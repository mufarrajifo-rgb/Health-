/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb", // Royal Blue
        secondary: "#3b82f6",
        accent: "#10b981", // Health Green
        danger: "#ef4444",
        warning: "#f59e0b",
        glass: "rgba(255, 255, 255, 0.2)",
        dark: "#1e293b",
      },
      fontFamily: {
        inter: ["Inter-Regular"],
        "inter-bold": ["Inter-Bold"],
      },
    },
  },
  plugins: [],
};
