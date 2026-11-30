export const OFFICIAL_SITE_URL = 'https://siuplug-dev.web.app';

export const PLAY_STORE_DEVELOPER_URL =
  'https://play.google.com/store/apps/dev?id=5992317723655773135';

export const STUDIO_CONTACT_EMAIL = 'siuplug.dev@gmail.com';

export const DEV_BANNER_PATH = '/src/assets/images/ps_dev_banner.jpg';
export const DEV_LOGO_PATH = '/src/assets/images/ps_dev_logo.png';
export const EDITORIAL_HERO_PATH = '/src/assets/images/siuplug_studio_hero_1796050716022.jpg';
export const EDITORIAL_COMMUNITY_PATH =
  '/src/assets/images/siuplug_komunitas_keluarga_1796050717569.jpg';
export const EDITORIAL_HOME_HEALTH_PATH =
  '/src/assets/images/siuplug_rumah_sehat_1796050720712.jpg';

export type AppCategory = 'Produktivitas' | 'Keuangan' | 'Gaya Hidup' | 'Utilitas';

export interface PlayStoreMediaAssets {
  iconUrl: string;
  screenshots: string[];
  portraitShowcase?: boolean;
  showcaseBg?: string;
}

export interface AppListing {
  id: string;
  title: string;
  slug: string;
  packageId: string;
  category: AppCategory;
  tagline: string;
  description: string;
  version: string;
  sizeMb: number;
  playStoreUrl: string;
  bannerUrl: string;
  iconAccent: string;
  releaseNotes: string;
  downloadsLabel: string;
  downloadsCount: number;
  ratingAvg: number;
  ratingCount: number;
  featured: boolean;
}

export const PLAYSTORE_MEDIA_BY_PACKAGE: Record<string, PlayStoreMediaAssets> = {
  'com.siuplug.kelolart': {
    iconUrl: '/src/assets/images/ps_kelolart_icon.png',
    screenshots: [
      '/src/assets/images/ps_kelolart_shot_1.jpg',
      '/src/assets/images/ps_kelolart_shot_2.jpg',
      '/src/assets/images/ps_kelolart_shot_3.jpg',
      '/src/assets/images/ps_kelolart_shot_4.jpg',
    ],
  },
  'com.siuplug.arisan': {
    iconUrl: '/src/assets/images/ps_arisan_icon.png',
    screenshots: [
      '/src/assets/images/ps_arisan_shot_1.jpg',
      '/src/assets/images/ps_arisan_shot_2.jpg',
      '/src/assets/images/ps_arisan_shot_3.jpg',
      '/src/assets/images/ps_arisan_shot_4.jpg',
    ],
  },
  'com.tory.inventory': {
    iconUrl: '/src/assets/images/ps_tory_icon.png',
    screenshots: [
      '/src/assets/images/ps_tory_shot_1.png',
      '/src/assets/images/ps_tory_shot_2.png',
      '/src/assets/images/ps_tory_shot_3.png',
      '/src/assets/images/ps_tory_shot_4.png',
    ],
    portraitShowcase: true,
    showcaseBg: '#FDF3E3',
  },
  'com.iniapa.app': {
    iconUrl: '/src/assets/images/ps_iniapa_icon.jpg',
    screenshots: [
      '/src/assets/images/ps_iniapa_shot_1.jpg',
      '/src/assets/images/ps_iniapa_shot_2.jpg',
      '/src/assets/images/ps_iniapa_shot_3.jpg',
      '/src/assets/images/ps_iniapa_shot_4.jpg',
    ],
  },
  'com.siuplug.fullscreenbrowser': {
    iconUrl: '/src/assets/images/ps_fullscreen_icon.png',
    screenshots: [
      '/src/assets/images/ps_fullscreen_shot_1.jpg',
      '/src/assets/images/ps_fullscreen_shot_2.png',
    ],
  },
};

export function getPlayStoreMedia(packageId: string, fallbackBanner: string): PlayStoreMediaAssets {
  const found = PLAYSTORE_MEDIA_BY_PACKAGE[packageId];
  if (found) return found;
  return {
    iconUrl: '',
    screenshots: fallbackBanner ? [fallbackBanner] : [],
  };
}

export const OFFICIAL_APPS: AppListing[] = [
  {
    id: 'kelola-kas-iuran-warga',
    title: 'Kelola : Kas & Iuran Warga',
    slug: 'kelola-kas-iuran-warga',
    packageId: 'com.siuplug.kelolart',
    category: 'Produktivitas',
    tagline: 'Aplikasi modern kelola kas, iuran, surat warga, & komunitas RT/RW terpadu.',
    description:
      'Kelola hadir sebagai platform manajemen komunitas digital yang dirancang untuk mewujudkan pengelolaan lingkungan yang transparan, rapi, dan mandiri. Cocok digunakan untuk Pengurus RT/RW, Perumahan, Cluster, Paguyuban Warga, Kompleks, hingga Komunitas Apartemen.\n\nDidukung sistem Cloud Real-Time sehingga seluruh data kas, setoran iuran, pengajuan surat warga dengan tanda tangan digital, papan pengumuman, kotak aduan, inventori, hingga pemilihan ketua tersinkronisasi otomatis antar perangkat pengurus dan warga.',
    version: '3.1.15',
    sizeMb: 18.4,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.siuplug.kelolart',
    bannerUrl: '/src/assets/images/ps_kelolart_shot_1.jpg',
    iconAccent: '#0F4C81',
    releaseNotes:
      'Baru di 3.1.15: Perbaikan bug penting. Kini dilengkapi pengelolaan komunitas secara online, layanan surat-menyurat, papan pengumuman anggota, kotak aduan & inventori, serta pemilihan ketua secara transparan.',
    downloadsLabel: '1 rb+',
    downloadsCount: 1500,
    ratingAvg: 4.9,
    ratingCount: 45,
    featured: true,
  },
  {
    id: 'arisan-catat-kocok-arisan',
    title: 'Arisan - Catat & Kocok Arisan',
    slug: 'arisan-catat-kocok-arisan',
    packageId: 'com.siuplug.arisan',
    category: 'Keuangan',
    tagline: 'Kelola grup, catat setoran, dan kocok arisan 100% adil. Langsung share ke WA!',
    description:
      'Solusi aplikasi arisan digital paling lengkap dan mudah digunakan untuk arisan keluarga, geng pertemanan, RT/RW, hingga rekan kantor.\n\nDilengkapi catatan setoran dan tunggakan otomatis yang memisahkan anggota lunas dan belum, animasi toples kocokan interaktif 100% acak tanpa rekayasa, pengelolaan banyak kelompok sekaligus, mode online agar anggota dapat memantau update langsung, serta bagikan rekap pemenang ke WhatsApp dalam satu klik.',
    version: '2.15.0',
    sizeMb: 16.2,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.siuplug.arisan',
    bannerUrl: '/src/assets/images/ps_arisan_shot_1.jpg',
    iconAccent: '#C2410C',
    releaseNotes:
      'Baru di 2.15.0: Kini sudah mendukung mode online sehingga anggota dapat melihat pembaruan langsung, perbaikan urutan putaran arisan, pembukaan putaran otomatis, dan kolom catatan khusus tiap putaran.',
    downloadsLabel: '1 rb+',
    downloadsCount: 1400,
    ratingAvg: 3.8,
    ratingCount: 26,
    featured: false,
  },
  {
    id: 'tory-inventaris-rumah',
    title: 'Tory - Inventaris Rumah',
    slug: 'tory-inventaris-rumah',
    packageId: 'com.tory.inventory',
    category: 'Produktivitas',
    tagline: 'Catat barang rumah, pantau garansi, riwayat servis & lokasi dengan rapi!',
    description:
      'Tory adalah aplikasi manajemen inventaris rumah tangga dan aset pribadi yang dirancang segar, ringan, dan praktis untuk seluruh keluarga.\n\nCatat nama barang, foto, harga dan tanggal pembelian, kelompokkan berdasarkan ruangan (Ruang Tamu, Kamar, Dapur, Garasi, Gudang), pantau pengingat garansi otomatis, simpan riwayat servis dan teknisi, serta ekspor laporan ke CSV atau kolaborasi bersama anggota keluarga dengan arsitektur offline-first.',
    version: '1.0.0',
    sizeMb: 15.2,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.tory.inventory',
    bannerUrl: '/src/assets/images/ps_tory_shot_1.png',
    iconAccent: '#EA580C',
    releaseNotes:
      'Rilis perdana Tory untuk membantu keluarga mencatat aset rumah tangga, melacak lokasi ruangan, memantau masa garansi, dan menyimpan riwayat servis.',
    downloadsLabel: 'Baru Rilis',
    downloadsCount: 100,
    ratingAvg: 5.0,
    ratingCount: 10,
    featured: false,
  },
  {
    id: 'iniapa-cari-tahu-biar-sehat',
    title: 'IniApa : Cari tahu biar sehat',
    slug: 'iniapa-cari-tahu-biar-sehat',
    packageId: 'com.iniapa.app',
    category: 'Gaya Hidup',
    tagline: 'Scan barcode & foto kemasan: cek gizi, gula, zat aditif & opini sehat warga!',
    description:
      'IniApa adalah aplikasi pemindai gizi dan komposisi makanan pintar yang dirancang untuk membantu keluarga Indonesia membuat pilihan konsumsi yang lebih sehat, cerdas, dan transparan.\n\nCukup pindai barcode atau potret tabel nutrisi kemasan untuk mendapatkan skor Nutri-Grade A hingga D, deteksi gula, garam, dan lemak jenuh berlebih, pengecekan zat aditif, catatan belanja personal, serta opini jujur dari komunitas warga.',
    version: '1.1.0',
    sizeMb: 21.6,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.iniapa.app',
    bannerUrl: '/src/assets/images/ps_iniapa_shot_1.jpg',
    iconAccent: '#01875F',
    releaseNotes:
      'Tampilan lebih sederhana dengan fitur personal baru: catat belanjaan Anda dan beri penanda produk favorit maupun yang ingin dihindari.',
    downloadsLabel: 'Rilis Baru',
    downloadsCount: 50,
    ratingAvg: 4.9,
    ratingCount: 12,
    featured: false,
  },
  {
    id: 'fullscreen-browser',
    title: 'Fullscreen Browser',
    slug: 'fullscreen-browser',
    packageId: 'com.siuplug.fullscreenbrowser',
    category: 'Utilitas',
    tagline: 'Browser web layar penuh murni. Tampilan cepat dan bebas gangguan.',
    description:
      'Fullscreen Browser adalah penampil web dan peluncur kios ultra-minimalis untuk penjelajahan tanpa gangguan, papan iklan digital, mesin kasir (POS), tampilan dasbor, dan aplikasi web.\n\nNikmati ruang layar penuh 100% tanpa bilah alamat atau tombol navigasi yang memakan ruang, dilengkapi bilah asisten mengambang cerdas, bookmark aplikasi web cepat, dukungan tema terang & gelap, serta mode jaga layar tetap aktif.',
    version: '1.2.0',
    sizeMb: 9.8,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.siuplug.fullscreenbrowser',
    bannerUrl: '/src/assets/images/ps_fullscreen_shot_1.jpg',
    iconAccent: '#1E293B',
    releaseNotes:
      'Perbaikan menu bawah saat disematkan agar tidak menutupi halaman web, penambahan tombol bagikan URL, dan dukungan bahasa Inggris.',
    downloadsLabel: '100+',
    downloadsCount: 150,
    ratingAvg: 4.8,
    ratingCount: 18,
    featured: false,
  },
];

export interface DeveloperService {
  index: string;
  title: string;
  summary: string;
  deliverables: string;
  inquiryTopic: InquiryTopic;
}

export const TECH_STACK_ITEMS = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Vite',
  'Android / Kotlin',
  'Firebase',
  'Node.js',
  'GitHub CI/CD',
] as const;

export const INQUIRY_TOPICS = [
  'Pembuatan Website',
  'Pembuatan Aplikasi Android',
  'Sistem Web & Dasbor Kustom',
  'Masukan Aplikasi',
  'Laporan Bug',
  'Lainnya',
] as const;

export type InquiryTopic = (typeof INQUIRY_TOPICS)[number];

export const DEVELOPER_SERVICES: DeveloperService[] = [
  {
    index: '01.',
    title: 'Pembuatan Website & Landing Page',
    summary:
      'Website profil usaha, portofolio profesional, halaman produk, dan situs resmi yang cepat, responsif di semua ukuran layar, serta siap diindeks mesin pencari.',
    deliverables: 'Desain UI/UX · Frontend React/Vite · SEO & Performa · Hosting & Domain',
    inquiryTopic: 'Pembuatan Website',
  },
  {
    index: '02.',
    title: 'Aplikasi Web & Dasbor Manajemen',
    summary:
      'Sistem berbasis web seperti dasbor admin, pencatatan kas & iuran, inventaris barang, formulir digital, hingga integrasi database real-time sesuai alur kerja tim Anda.',
    deliverables: 'Arsitektur Frontend · Database & Auth · Kontrol Akses · Deploy Otomatis',
    inquiryTopic: 'Sistem Web & Dasbor Kustom',
  },
  {
    index: '03.',
    title: 'Pengembangan Aplikasi Android',
    summary:
      'Membangun aplikasi Android dari nol hingga siap rilis di Google Play Store—mulai dari aplikasi utilitas harian, komunitas, hingga produk yang terhubung ke cloud.',
    deliverables: 'Antarmuka Mobile · Offline-First / Cloud Sync · Integrasi AdMob · Rilis Play Store',
    inquiryTopic: 'Pembuatan Aplikasi Android',
  },
  {
    index: '04.',
    title: 'Perbaikan, Optimasi & Pemeliharaan',
    summary:
      'Merapikan situs atau aplikasi yang sudah berjalan: perbaikan bug, peningkatan tampilan mobile, audit keamanan aturan database, hingga setup CI/CD GitHub ke Firebase.',
    deliverables: 'Audit Kode · Perbaikan UI/UX · Optimasi Kecepatan · Dukungan Berkelanjutan',
    inquiryTopic: 'Sistem Web & Dasbor Kustom',
  },
];

export interface InquiryFormValues {
  senderName: string;
  senderEmail: string;
  topic: InquiryTopic;
  appName: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiryForm(values: InquiryFormValues): {
  valid: boolean;
  error?: string;
  sanitized?: InquiryFormValues;
} {
  const senderName = values.senderName.trim().slice(0, 80);
  if (senderName.length < 2) {
    return { valid: false, error: 'Nama minimal 2 karakter.' };
  }
  const senderEmail = values.senderEmail.trim().slice(0, 254).toLowerCase();
  if (senderEmail.length < 5 || !EMAIL_PATTERN.test(senderEmail)) {
    return { valid: false, error: 'Masukkan alamat email yang valid.' };
  }
  const appName = (values.appName || '').trim().slice(0, 80);
  const message = values.message.trim().slice(0, 1500);
  if (message.length < 10) {
    return { valid: false, error: 'Pesan minimal 10 karakter agar kami bisa membantu dengan jelas.' };
  }
  return {
    valid: true,
    sanitized: {
      senderName,
      senderEmail,
      topic: values.topic,
      appName,
      message,
    },
  };
}
