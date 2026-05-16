/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Info Penerima ─────────────────────────────────────────────
  name: "Nisda",
  photo: "./img/nisda.jpeg",
  music: "./music/hbd.mpeg",

  // ── Warna Tema ────────────────────────────────────────────────
  colors: {
    primary: "#f472b6",
    accent: "#60a5fa",

    dark: {
      background: "#0f172a",
      text: "#f1f5f9",
    },

    light: {
      background: "#fafaf9",
      text: "#1e293b",
    },
  },

  // ── Mode Default ──────────────────────────────────────────────
  // Pilihan: "dark" atau "light"
  defaultMode: "dark",

  // ── Bagian Halaman ────────────────────────────────────────────
  sections: [

    {
      type: "greeting",
      title: "Hai",
      subtitle: "Namamu indah untuk diucapkan.",
    },

    {
      type: "countdown",
      from: 3,
      goText: "🎉",
    },

    {
      type: "announcement",
      text: "Hari ini adalah harimu ✨",
    },

    {
      type: "chatbox",
      message:
        "Selamat ulang tahun yaa 🌙 Semoga langkahmu selalu menemukan hal-hal baik, dan semoga bahagiamu tumbuh perlahan seperti pagi yang datang tanpa suara.",
      buttonText: "Kirim",
    },

    {
      type: "ideas",
      lines: [
        "Awalnya aku hanya ingin mengucapkan selamat ulang tahun biasa.",
        "Tapi rasanya terlalu sederhana.",
        "Lalu aku sadar, aku ingin membuat sesuatu yang sedikit berbeda.",
        "Karena,",
        "Beberapa orang memang pantas diingat lebih lama <span>✨</span>",
      ],

      bigLetters: "UNTUKMU",
    },

    {
      type: "quote",

      text:
        "Ada orang-orang yang hadir seperti hujan di malam hari. Tidak banyak bicara, tapi cukup membuat dunia terasa lebih tenang.",

      author: "Untuk Nisda",
    },

    {
      type: "stars",
      count: 40,
    },

    {
      type: "balloons",
      count: 25,
    },

    {
      type: "profile",

      wishTitle: "Selamat Ulang Tahun 🎂",

      wishText:
        "Semoga semua hal baik menemukan jalan menuju hidupmu. Dan semoga dunia memperlakukanmu dengan lebih lembut tahun ini.",
    },

    {
      type: "fireworks",
      count: 24,
    },

    {
      type: "confetti",
      count: 9,
    },

    {
      type: "closing",

      text:
        "Terima kasih sudah sampai di akhir halaman kecil ini 🌙",

      replayText:
        "Klik lagi kalau ingin mengulang semuanya dari awal ✨",
    },
  ],
};