/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warna ini diambil dari Mockup Anda
        "brand-navy": "#0F172A", // Warna Latar Hero & Footer (Biru Gelap)
        "brand-lime": "#84CC16", // Warna Tombol & Aksen (Hijau Terang)
        "brand-dark": "#020617", // Warna Tombol Hitam/Gelap
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
