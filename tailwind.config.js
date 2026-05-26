/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        saffron: "#E8581A",
        "saffron-light": "#F07040",
        "saffron-dark": "#C44A10",
        trust: "#1A6BE8",
        success: "#18A86A",
        "bg-light": "#F8F6F1",
        "bg-dark": "#141210",
        "surface-light": "#FFFFFF",
        "surface-dark": "#1E1C18",
        "text-primary-light": "#1A1512",
        "text-primary-dark": "#F0EDE8",
        "text-secondary-light": "#6B6560",
        "text-secondary-dark": "#9E9890",
        "border-light": "#E5E1DA",
        "border-dark": "#2A2820",
      },
      fontFamily: {
        inter: ["Inter_400Regular"],
        "inter-medium": ["Inter_500Medium"],
        "inter-semibold": ["Inter_600SemiBold"],
        "inter-bold": ["Inter_700Bold"],
        mono: ["JetBrainsMono_400Regular"],
      },
    },
  },
  plugins: [],
};
