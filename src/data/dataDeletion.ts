export interface AppDataDeletionGuide {
  slug: string;
  appTitle: string;
  packageId: string;
  playStoreUrl: string;
  category: string;
  hasAccountOrCloudSync: boolean;
  processingTime: string;
  lastUpdated: string;
  overview: string;
  englishSummary: string;
  selfServiceSteps: string[];
  deletedDataItems: string[];
  retainedDataItems: string[];
}

export const APP_DATA_DELETION_GUIDES: AppDataDeletionGuide[] = [
  {
    slug: 'kelola-kas-iuran-warga',
    appTitle: 'Kelola : Kas & Iuran Warga',
    packageId: 'com.siuplug.kelolart',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.siuplug.kelolart',
    category: 'Produktivitas · Manajemen Komunitas',
    hasAccountOrCloudSync: true,
    processingTime: 'Maksimal 7 hari kerja setelah verifikasi kepemilikan akun',
    lastUpdated: '30 November 2026',
    overview:
      'Pengguna Kelola dapat mengajukan penghapusan akun beserta data pribadi terkait (identitas masuk, keanggotaan lingkungan, dan lampiran pribadi) langsung melalui formulir permintaan di halaman ini maupun melalui menu pengaturan akun di aplikasi.',
    englishSummary:
      'Users of Kelola : Kas & Iuran Warga can request deletion of their account and associated personal data (sign-in email, profile name, community membership, and uploaded personal attachments) at any time via this page or by emailing siuplug.dev@gmail.com. Verified requests are completed within 7 business days.',
    selfServiceSteps: [
      'Buka aplikasi Kelola : Kas & Iuran Warga dan masuk ke akun Anda.',
      'Untuk menghapus catatan transaksi, pengumuman, atau inventori tertentu yang Anda buat, buka menu terkait lalu pilih Hapus (khusus peran pengurus/pembuat data).',
      'Untuk menghapus akun secara menyeluruh beserta seluruh data pribadi dari server cloud, kirimkan permintaan melalui formulir di halaman ini menggunakan alamat email akun yang terdaftar.',
    ],
    deletedDataItems: [
      'Kredensial autentikasi akun (alamat email, nama tampilan, dan ID pengguna).',
      'Tautan keanggotaan Anda dari komunitas RT/RW atau paguyuban terkait.',
      'Foto profil, lampiran struk pribadi, serta pengajuan aduan yang terikat pada akun Anda.',
    ],
    retainedDataItems: [
      'Catatan pembukuan kas bersama milik organisasi RT/RW yang masih aktif dikelola oleh pengurus lain dapat dipertahankan dalam bentuk arsip komunitas tanpa identitas pribadi Anda.',
      'Log keamanan dan diagnostik crash anonim disimpan sementara maksimal 30 hari sebelum terhapus otomatis.',
    ],
  },
  {
    slug: 'arisan-catat-kocok-arisan',
    appTitle: 'Arisan - Catat & Kocok Arisan',
    packageId: 'com.siuplug.arisan',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.siuplug.arisan',
    category: 'Keuangan · Pengelolaan Grup Arisan',
    hasAccountOrCloudSync: true,
    processingTime: 'Seketika untuk data lokal · Maksimal 7 hari kerja untuk data Mode Online',
    lastUpdated: '30 November 2026',
    overview:
      'Untuk penggunaan offline, seluruh data arisan dapat dihapus langsung dari aplikasi atau perangkat Anda. Bagi pengguna Mode Online yang menyinkronkan grup ke cloud, Anda dapat mengajukan penghapusan akun serta data grup online melalui halaman ini.',
    englishSummary:
      'Arisan users can delete local groups directly in-app or by clearing app storage. For optional Online Mode groups synced to the cloud, users can submit an account and cloud data deletion request on this page, processed within 7 business days.',
    selfServiceSteps: [
      'Untuk menghapus grup atau daftar peserta lokal: buka aplikasi Arisan → pilih grup → tekan menu Hapus Grup atau Hapus Anggota.',
      'Untuk membersihkan seluruh data offline di ponsel: buka Pengaturan Android → Aplikasi → Arisan → Penyimpanan → Hapus Data (atau copot pemasangan aplikasi).',
      'Untuk menghapus akun dan data grup yang tersinkronisasi di Mode Online: lengkapi formulir permintaan hapus data di halaman ini.',
    ],
    deletedDataItems: [
      'Identitas akun Mode Online (email dan pengenal pengguna).',
      'Daftar grup arisan online, nama anggota, status setoran, serta riwayat putaran yang tersimpan di server.',
    ],
    retainedDataItems: [
      'Tidak ada data pribadi yang ditahan setelah permintaan penghapusan Mode Online selesai diproses.',
      'Data mode offline berada 100% di penyimpanan internal perangkat Anda dan langsung terhapus saat Anda membersihkan data aplikasi.',
    ],
  },
  {
    slug: 'tory-inventaris-rumah',
    appTitle: 'Tory - Inventaris Rumah',
    packageId: 'com.tory.inventory',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.tory.inventory',
    category: 'Produktivitas · Inventaris Rumah Tangga',
    hasAccountOrCloudSync: true,
    processingTime: 'Seketika untuk data offline · Maksimal 7 hari kerja untuk sinkronisasi keluarga',
    lastUpdated: '30 November 2026',
    overview:
      'Tory bekerja secara offline-first sehingga data barang, foto nota, dan garansi tersimpan langsung di perangkat Anda. Jika Anda mengaktifkan kolaborasi keluarga opsional dan ingin menghapus salinan data di cloud, ajukan permintaan melalui halaman ini.',
    englishSummary:
      'Tory stores home inventory items, photos, and warranty records locally on your device by default. Uninstalling or clearing app storage deletes local data immediately. If optional family cloud sync was enabled, you may request permanent cloud data deletion here within 7 business days.',
    selfServiceSteps: [
      'Hapus barang, foto nota, atau ruangan satu per satu langsung di dalam aplikasi Tory.',
      'Untuk menghapus seluruh catatan inventaris lokal di perangkat Anda, lakukan Pengaturan Android → Aplikasi → Tory → Hapus Data, atau copot pemasangan aplikasi.',
      'Jika Anda pernah memakai fitur sinkronisasi/berbagi inventaris keluarga ke cloud, isi formulir di halaman ini untuk menghapus salinan cloud beserta kode keluarga Anda.',
    ],
    deletedDataItems: [
      'Salinan data inventaris cloud yang terhubung dengan kode keluarga atau akun Anda.',
      'Foto barang, kartu garansi, dan riwayat servis yang pernah disinkronkan secara opsional.',
    ],
    retainedDataItems: [
      'Siuplug Dev tidak menyimpan salinan data penggunaan offline Anda di server.',
      'File CSV hasil ekspor yang sudah Anda simpan sendiri di memori ponsel tetap berada di bawah kendali perangkat Anda.',
    ],
  },
  {
    slug: 'iniapa-cari-tahu-biar-sehat',
    appTitle: 'IniApa : Cari tahu biar sehat',
    packageId: 'com.iniapa.app',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.iniapa.app',
    category: 'Gaya Hidup · Pemindai Gizi & Komposisi',
    hasAccountOrCloudSync: true,
    processingTime: 'Maksimal 7 hari kerja setelah verifikasi permintaan',
    lastUpdated: '30 November 2026',
    overview:
      'Anda dapat menghapus catatan belanja dan riwayat pemindaian langsung di dalam aplikasi IniApa, atau mengajukan penghapusan menyeluruh atas akun, preferensi personal, dan opini komunitas yang pernah Anda kirimkan.',
    englishSummary:
      'IniApa users can clear shopping notes and scan history inside the app, or request deletion of their personal profile, preferences, and submitted community product opinions via this page. Verified requests are processed within 7 business days.',
    selfServiceSteps: [
      'Buka aplikasi IniApa untuk menghapus catatan belanja, penanda produk favorit, atau riwayat pemindaian personal Anda.',
      'Jika Anda pernah mengirimkan opini komunitas atau masuk menggunakan akun tertentu dan ingin menghapus seluruh jejaknya dari server, kirimkan permintaan melalui formulir di halaman ini.',
    ],
    deletedDataItems: [
      'Identitas akun atau pengenal pengguna yang terdaftar pada aplikasi IniApa.',
      'Daftar catatan belanja personal, preferensi produk favorit/dihindari, dan riwayat pemindaian yang terhubung ke akun.',
      'Komentar atau opini produk komunitas yang dikirimkan oleh akun Anda.',
    ],
    retainedDataItems: [
      'Informasi nilai gizi umum dan kode barcode produk kemasan publik yang sudah diverifikasi tetap dipertahankan sebagai basis data katalog tanpa keterkaitan ke identitas pribadi Anda.',
    ],
  },
  {
    slug: 'fullscreen-browser',
    appTitle: 'Fullscreen Browser',
    packageId: 'com.siuplug.fullscreenbrowser',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.siuplug.fullscreenbrowser',
    category: 'Utilitas · Browser Layar Penuh & Kios',
    hasAccountOrCloudSync: false,
    processingTime: 'Seketika langsung dari perangkat Anda',
    lastUpdated: '30 November 2026',
    overview:
      'Fullscreen Browser tidak memiliki sistem login akun dan tidak mengumpulkan atau menyimpan riwayat penjelajahan, bookmark, maupun URL yang Anda buka di server pengembang. Seluruh data tersimpan 100% lokal di perangkat Anda.',
    englishSummary:
      'Fullscreen Browser requires no account and collects zero browsing history, bookmarks, or visited URLs on Siuplug Dev servers. All browser data, cache, and bookmarks are stored 100% locally on your Android device and can be deleted instantly in-app or via Android App Settings.',
    selfServiceSteps: [
      'Buka menu pengaturan di dalam Fullscreen Browser untuk menghapus daftar bookmark, cache, dan riwayat WebView.',
      'Atau buka Pengaturan Android → Aplikasi → Fullscreen Browser → Penyimpanan → Hapus Cache & Hapus Data untuk membersihkan seluruh data lokal seketika.',
      'Jika Anda pernah menghubungi dukungan kami lewat email dan ingin riwayat korespondensi tersebut dihapus, ajukan melalui formulir di halaman ini.',
    ],
    deletedDataItems: [
      'Seluruh bookmark, URL cepat, cookie situs web pihak ketiga, dan cache WebView di penyimpanan lokal perangkat Android Anda.',
      'Riwayat korespondensi email dukungan apabila Anda mengajukan penghapusan melalui halaman ini.',
    ],
    retainedDataItems: [
      'Tidak ada akun pengguna maupun data penjelajahan yang disimpan di server Siuplug Dev.',
    ],
  },
];

export function getDataDeletionGuideBySlug(slug: string | null | undefined): AppDataDeletionGuide {
  if (slug) {
    const normalized = slug.trim().toLowerCase();
    const found = APP_DATA_DELETION_GUIDES.find((g) => g.slug.toLowerCase() === normalized);
    if (found) return found;
  }
  return APP_DATA_DELETION_GUIDES[0];
}
