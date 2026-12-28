export const INITIAL_CAPITAL = 1000000;
export const PRICE_SINGKONG = 2000;
export const PRICE_UBI = 2500;

export const STORAGE_KEYS = {
  checks: 'kukusan_batang_agam_v1_checks',
  tab: 'kukusan_batang_agam_v1_tab',
  salesLogs: 'kukusan_batang_agam_v1_sales_logs',
};

export const BUDGET_ALLOCATION = [
  {
    id: 'equipment',
    label: 'Peralatan & Banner',
    amount: 650000,
    detail: 'Meja Rp220rb, kompor Rp135rb, dandang Rp130rb, spanduk Rp80rb, alat kecil Rp85rb',
    color: 'bg-[#2D4739]',
    dotColor: 'bg-[#2D4739]',
  },
  {
    id: 'change',
    label: 'Modal Kembalian Tunai',
    amount: 100000,
    detail: 'Uang pecahan kecil untuk transaksi tunai di lapak',
    color: 'bg-[#D97706]',
    dotColor: 'bg-[#D97706]',
  },
  {
    id: 'buffer',
    label: 'Bahan Awal & Buffer',
    amount: 250000,
    detail: 'Gas kaleng, kemasan, singkong/ubi/topping hari pertama',
    color: 'bg-[#6B8E78]',
    dotColor: 'bg-[#6B8E78]',
  },
];

export const PHASE_1_ITEMS = [
  {
    id: 'p1-1',
    title: 'Beli meja lipat portable ukuran 120x60 cm (±Rp220.000) - pilih yang ringan dibawa motor.',
    estimatedCost: 220000,
    priceLabel: '±Rp220.000',
    tag: 'Peralatan',
  },
  {
    id: 'p1-2',
    title: 'Beli kompor gas portable 2-in-1 (±Rp135.000) - bisa gas kaleng di lapak & LPG 3kg di rumah.',
    estimatedCost: 135000,
    priceLabel: '±Rp135.000',
    tag: 'Peralatan',
  },
  {
    id: 'p1-3',
    title: 'Beli dandang/panci kukus ukuran 28–30 cm (±Rp130.000).',
    estimatedCost: 130000,
    priceLabel: '±Rp130.000',
    tag: 'Peralatan',
  },
  {
    id: 'p1-4',
    title: 'Cetak spanduk/banner meja depan ukuran 120x60 cm (±Rp80.000) dengan tulisan besar: "KUKUSAN HANGAT & SEHAT — Mulai Rp2.000".',
    estimatedCost: 80000,
    priceLabel: '±Rp80.000',
    tag: 'Branding',
  },
  {
    id: 'p1-5',
    title: 'Siapkan alat tempur kecil: capit makanan, pisau, parutan keju/kelapa, lap bersih, wadah topping (±Rp85.000).',
    estimatedCost: 85000,
    priceLabel: '±Rp85.000',
    tag: 'Alat Kecil',
  },
  {
    id: 'p1-6',
    title: 'Siapkan QRIS (GoPay/ShopeePay/Bank Jago) + uang tunai pecahan kecil Rp100.000 untuk kembalian.',
    estimatedCost: 100000,
    priceLabel: 'Rp100.000',
    tag: 'Pembayaran',
  },
  {
    id: 'p1-7',
    title: 'Survei titik mangkal strategis di Batang Agam (jalur jogging/pejalan kaki ramai pukul 16.00–21.00 WIB) & konfirmasi aturan/iuran kebersihan ke koordinator setempat.',
    estimatedCost: 0,
    priceLabel: 'Survei & Izin',
    tag: 'Lokasi',
  },
];

export const PHASE_2_ITEMS = [
  {
    id: 'p2-1',
    title: 'Belanja bahan segar pagi hari di Pasar Ibuh Payakumbuh (Singkong pulen, ubi madu/ungu, kelapa parut muda).',
    timeTag: 'Pagi • Pasar Ibuh',
  },
  {
    id: 'p2-2',
    title: 'Pre-cook 90% di rumah pakai LPG 3kg (kukus singkong & ubi sampai empuk di rumah agar hemat gas kaleng dan cepat saji di lapak).',
    timeTag: 'Siang • Dapur',
  },
  {
    id: 'p2-3',
    title: 'Racik cocolan & topping (kelapa parut kukus + garam sedikit agar tidak cepat basi, saus gula aren, parutan keju, susu kental manis).',
    timeTag: 'Siang • Topping',
  },
  {
    id: 'p2-4',
    title: 'Cek kelengkapan tas/boks berangkat: Gas kaleng cadangan, korek api, kemasan paper cup/mika, tusuk sate, tisu, kantong plastik.',
    timeTag: '15.00 WIB • Packing',
  },
  {
    id: 'p2-5',
    title: 'Nyalakan dandang di lapak pukul 16.00 WIB dengan api kecil agar uap hangat terus mengepul sebagai penarik perhatian.',
    timeTag: '16.00 WIB • Buka Lapak',
  },
];

export const PHASE_3_ITEMS = [
  {
    id: 'p3-1',
    title: 'Teknik "Free Tester": Potong kecil-kecil ubi madu/singkong hangat untuk dibagikan gratis ke pelari/pengunjung yang lewat.',
    strategyTag: 'Akuisisi',
  },
  {
    id: 'p3-2',
    title: 'Terapkan Upselling Paket Hemat: Tawarkan "Paket Mix Singkong & Ubi Rp4.500" (Singkong Rp2.000 + Ubi Rp2.500) atau paket borongan Rp10.000 ke pengunjung yang datang berdua atau bersama keluarga.',
    strategyTag: 'Upselling',
  },
  {
    id: 'p3-3',
    title: 'Buat Kartu Stamp Loyalitas sederhana (Beli 5x Gratis 1 porsi) untuk mengikat warga lokal yang rutin olahraga di Batang Agam.',
    strategyTag: 'Retensi',
  },
  {
    id: 'p3-4',
    title: 'Rekam 1 video pendek (10–15 detik) uap panas kukusan dengan latar sore Batang Agam, upload ke TikTok, IG Reels & Status WA pakai tagar #KulinerPayakumbuh #BatangAgam.',
    strategyTag: 'Konten Lokal',
  },
  {
    id: 'p3-5',
    title: 'Buka jalur Pre-Order (PO) H-1 via WhatsApp untuk acara arisan, rapat kantor, komunitas lari/sepeda, dan paket Jumat Berkah.',
    strategyTag: 'Scalable PO',
  },
];

export const ALL_CHECKLIST_ITEMS = [
  ...PHASE_1_ITEMS,
  ...PHASE_2_ITEMS,
  ...PHASE_3_ITEMS,
];

const MONTHS_FULL_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const MONTHS_SHORT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const DAYS_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getCurrentMonthKey() {
  return getTodayDateString().slice(0, 7);
}

export function formatMonthPeriod(monthKey) {
  const [yStr, mStr] = String(monthKey || '').split('-');
  const y = Number.parseInt(yStr, 10);
  const m = Number.parseInt(mStr, 10);
  if (!Number.isFinite(y) || !Number.isFinite(m) || m < 1 || m > 12) {
    return monthKey;
  }
  return `${MONTHS_FULL_ID[m - 1]} ${y}`;
}

export function formatShortDateId(dateStr) {
  const [yStr, mStr, dStr] = String(dateStr || '').split('-');
  const y = Number.parseInt(yStr, 10);
  const m = Number.parseInt(mStr, 10);
  const d = Number.parseInt(dStr, 10);
  if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) {
    return dateStr;
  }
  const dateObj = new Date(y, m - 1, d);
  const dayName = DAYS_SHORT_ID[dateObj.getDay()];
  const monthName = MONTHS_SHORT_ID[dateObj.getMonth()];
  return `${dayName}, ${d} ${monthName} ${y}`;
}

export function shiftMonthKey(monthKey, delta) {
  const [yStr, mStr] = String(monthKey || '').split('-');
  const y = Number.parseInt(yStr, 10);
  const m = Number.parseInt(mStr, 10);
  if (!Number.isFinite(y) || !Number.isFinite(m)) {
    return getCurrentMonthKey();
  }
  const shifted = new Date(y, m - 1 + delta, 1);
  const nextY = shifted.getFullYear();
  const nextM = String(shifted.getMonth() + 1).padStart(2, '0');
  return `${nextY}-${nextM}`;
}

export function formatRupiah(value) {
  const num = Number.isFinite(value) ? Math.round(value) : 0;
  const formatted = new Intl.NumberFormat('id-ID').format(Math.abs(num));
  return num < 0 ? `-Rp${formatted}` : `Rp${formatted}`;
}
