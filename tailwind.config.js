const themes = require("daisyui/src/colors/themes");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light: {
          ...themes["[data-theme=light]"],
          primary: "#07A698",
        },
      },
      {
        dark: {
          ...themes["[data-theme=dark]"],
          primary: "#07A698",
        },
      },
    ],
  },
};
