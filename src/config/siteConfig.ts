
/**
 * ============================================================
 *  ALIAN — SITE CONFIGURATION
 *  Semua pengaturan website ada di sini.
 * ============================================================
 */

export const siteConfig = {
  // =========================
// BRAND
// =========================
brand: 'ALIAN',
brandSymbol: 'ALN',
brandSub: 'BENMEST',
brandSubLine: 'PREMIUM',
tagline: 'BEYOND THE BALE.',
description: 'Pilihan ball import untuk kebutuhan usaha dan bisnis Anda.',

// =========================
// BRAND COLORS
// =========================
brandColor: '#0B1F33',

  // =========================
  // WHATSAPP
  // Nomor format internasional, tanpa + atau spasi
  // =========================
  whatsappNumber: '6285602309570',

  whatsappMessage:
    'Halo ALIAN, saya melihat website ALIAN dan ingin bertanya mengenai ball import yang tersedia.',

  // =========================
  // SOCIAL MEDIA
  // Ganti jika username akun resmi berbeda
  // =========================
  instagramUrl: 'https://www.instagram.com/alian_benmest/',
  tiktokUrl: 'https://www.tiktok.com/@alianbenmest_premium?lang=id-ID',

  // =========================
  // LOCATION
  // =========================
  location: 'https://www.google.com/maps/place/Mekar+Mulya,+Kec.+Panyileukan,+Kota+Bandung,+Jawa+Barat/@-6.930375,107.6947251,1729m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e68c2cea25d564f:0xd6b719fdb6f5b2d4!8m2!3d-6.9324445!4d107.7014482!16s%2Fg%2F1hc0hl927?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D',

  // =========================
  // IMAGES
  // File disimpan di folder public/images/
  // =========================
  heroImage: '/images/hero-alian.jpeg',
  aboutImage: '/images/about.jpg',

  // =========================
  // GOOGLE SHEETS
  // Masukkan URL CSV hasil Publish to web
  // Kosongkan jika belum tersedia
  // =========================
  stockSheetUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTqIfDsre93loH5lxuVIgo3S35yB3Z3nfTITvFnT8CSX-s448WtyZMaHBZV_KSIq3imzgL27Pvgj_MV/pub?gid=663667285&single=true&output=csv',

  testimonialSheetUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTqIfDsre93loH5lxuVIgo3S35yB3Z3nfTITvFnT8CSX-s448WtyZMaHBZV_KSIq3imzgL27Pvgj_MV/pub?gid=457251956&single=true&output=csv',

  // =========================
  // AUTO REFRESH
  // 5 menit
  // =========================
  refreshIntervalMs: 5 * 60 * 1000,
} as const;


// ============================================================
// WHATSAPP LINK GENERATOR
// ============================================================

export const whatsappLink = (() => {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;

  return `${base}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;
})();
