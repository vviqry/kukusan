# Kukusan Batang Agam — Execution & Gacor Playbook

Web app interaktif & mobile-first untuk membantu eksekusi bisnis kuliner kukusan (ubi madu/ungu, singkong pulen, jagung manis) dengan modal awal **±Rp1.000.000** di kawasan Batang Agam, Payakumbuh.

Dibangun dengan **React**, **Tailwind CSS v4**, **Lucide Icons**, dan **Vite**, dengan penyimpanan progres otomatis di `localStorage`.

## Fitur Utama

- **Header & Progress Bar Keseluruhan (0%–100%)** + tombol **Reset Harian** khusus mengosongkan checklist Fase 2 tanpa menghapus progres Fase 1 & Fase 3.
- **Tab 1 — Fase 1 (Setup & Belanja Modal ±Rp1.000.000)**: Ringkasan alokasi budget real-time dan 7 checklist setup awal.
- **Tab 2 — Fase 2 (SOP Dapur & Persiapan Harian)**: 5 checklist operasional harian yang bisa di-reset setiap pagi.
- **Tab 3 — Fase 3 (Strategi Bikin Gacor & Scalable)**: 5 strategi akuisisi, upselling, retensi, konten lokal, dan PO H-1.
- **Tab 4 — Kalkulator Omzet & Balik Modal (BEP)**: Simulasi harian Porsi Satuan (`Rp7.000`), Paket Mix Komplit (`Rp15.000`), belanja bahan, laba bersih, margin, proyeksi 30 hari, dan estimasi hari balik modal.
- **Dukungan PWA (Installable & Offline-Ready)**: Dapat dipasang ke layar utama HP (Android Chrome / iOS Safari) dan tetap berjalan tanpa koneksi internet berkat Service Worker (`vite-plugin-pwa` + Workbox).

## Cara Menjalankan

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
```
