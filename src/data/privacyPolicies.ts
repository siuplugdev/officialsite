export interface PrivacyPolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface AppPrivacyPolicy {
  slug: string;
  appTitle: string;
  packageId: string;
  playStoreUrl: string;
  category: string;
  effectiveDate: string;
  lastUpdated: string;
  dataModelSummary: string;
  englishSummary: string;
  permissions: Array<{
    name: string;
    purpose: string;
  }>;
  sections: PrivacyPolicySection[];
}

export const STUDIO_CONTACT_EMAIL = 'siuplug.dev@gmail.com';
export const STUDIO_NAME = 'Siuplug Dev.';

export const APP_PRIVACY_POLICIES: AppPrivacyPolicy[] = [
  {
    slug: 'kelola-kas-iuran-warga',
    appTitle: 'Kelola : Kas & Iuran Warga',
    packageId: 'com.siuplug.kelolart',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.siuplug.kelolart',
    category: 'Produktivitas · Manajemen Komunitas',
    effectiveDate: '1 Januari 2025',
    lastUpdated: '30 November 2026',
    dataModelSummary: 'Sinkronisasi Cloud Komunitas (RT/RW, Kas, Iuran & Layanan Warga)',
    englishSummary:
      'Kelola collects only account credentials and community records entered by administrators or residents (cashbook entries, dues, announcements, resident letters) to sync securely across authorized members of the same neighborhood community. We never sell personal data to third parties.',
    permissions: [
      {
        name: 'Internet & Status Jaringan',
        purpose: 'Menyinkronkan data kas, iuran, pengumuman, dan surat warga secara real-time antar pengurus dan anggota komunitas.',
      },
      {
        name: 'Kamera & Penyimpanan (Opsional)',
        purpose: 'Memindai kode bergabung komunitas, mengunggah bukti pembayaran iuran, serta melampirkan foto pada aduan atau inventori lingkungan.',
      },
      {
        name: 'Notifikasi (Opsional)',
        purpose: 'Mengirimkan pemberitahuan pengumuman warga, status pengajuan surat, dan pengingat iuran rutin.',
      },
    ],
    sections: [
      {
        heading: '1. Informasi yang Kami Kumpulkan',
        paragraphs: [
          'Saat Anda menggunakan Kelola : Kas & Iuran Warga, kami hanya mengumpulkan informasi yang diperlukan untuk menjalankan fungsi administrasi komunitas RT/RW, perumahan, atau paguyuban secara transparan.',
        ],
        bullets: [
          'Informasi Akun: nama tampilan, alamat email, atau identitas masuk yang digunakan untuk memverifikasi peran Anda sebagai pengurus (admin/bendahara/sekretaris) atau warga.',
          'Data Komunitas yang Anda Input: catatan kas masuk/keluar, status pembayaran iuran, pengumuman, kotak aduan, data inventori lingkungan, pengajuan surat warga, dan hasil pemungutan suara internal.',
          'Bukti & Lampiran: foto struk pembayaran atau dokumentasi kegiatan yang secara sadar Anda pilih untuk diunggah.',
          'Data Diagnostik Dasar: log kerusakan teknis (crash logs) anonim untuk memperbaiki bug dan menjaga kestabilan aplikasi.',
        ],
      },
      {
        heading: '2. Cara Kami Menggunakan Informasi',
        paragraphs: [
          'Seluruh data yang Anda masukkan semata-mata digunakan untuk menyediakan layanan pencatatan dan transparansi komunitas di dalam grup lingkungan Anda.',
        ],
        bullets: [
          'Menampilkan laporan keuangan kas dan status iuran secara real-time kepada anggota komunitas yang berwenang.',
          'Memproses administrasi surat-menyurat warga, papan pengumuman, dan fitur pemilihan ketua di internal komunitas.',
          'Menjaga keamanan akses berbasis peran agar hanya pengurus resmi yang dapat mengubah data keuangan.',
          'Kami TIDAK pernah menjual, menyewakan, atau memperdagangkan data warga kepada pihak ketiga atau pengiklan.',
        ],
      },
      {
        heading: '3. Penyimpanan, Keamanan & Layanan Pihak Ketiga',
        paragraphs: [
          'Data komunitas disimpan pada infrastruktur cloud yang terenkripsi saat transit (HTTPS/TLS) dan saat tersimpan, dengan kontrol akses ketat per komunitas sehingga satu lingkungan tidak dapat melihat data lingkungan lain.',
          'Aplikasi ini dapat memanfaatkan layanan standar Google Play Services dan infrastruktur cloud Firebase (Google LLC) untuk autentikasi, penyimpanan basis data, dan diagnostik aplikasi sesuai kebijakan keamanan Google.',
        ],
      },
      {
        heading: '4. Retensi & Penghapusan Data (Hak Pengguna)',
        paragraphs: [
          'Data komunitas disimpan selama grup lingkungan atau akun Anda masih aktif digunakan. Pengurus komunitas dapat menghapus catatan transaksi, pengumuman, atau anggota secara langsung dari aplikasi.',
          'Anda berhak meminta penghapusan akun beserta seluruh data pribadi yang terkait kapan saja dengan mengirimkan email ke siuplug.dev@gmail.com dengan subjek "Permintaan Hapus Data - Kelola" beserta alamat email akun yang terdaftar. Permintaan akan diproses maksimal dalam 7 hari kerja.',
        ],
      },
      {
        heading: '5. Privasi Anak',
        paragraphs: [
          'Kelola memiliki rating konten 3+ dan ditujukan bagi pengurus maupun warga dewasa untuk pengelolaan lingkungan. Kami tidak secara sengaja mengumpulkan informasi pribadi dari anak di bawah usia 13 tahun tanpa persetujuan orang tua atau wali.',
        ],
      },
      {
        heading: '6. Perubahan Kebijakan & Kontak Pengembang',
        paragraphs: [
          'Kami dapat memperbarui Kebijakan Privasi ini sewaktu-waktu seiring pengembangan fitur baru. Tanggal pembaruan terbaru akan selalu ditampilkan di bagian atas halaman ini.',
          'Jika Anda memiliki pertanyaan terkait privasi atau permintaan penghapusan data, hubungi Siuplug Dev. melalui email resmi siuplug.dev@gmail.com.',
        ],
      },
    ],
  },
  {
    slug: 'arisan-catat-kocok-arisan',
    appTitle: 'Arisan - Catat & Kocok Arisan',
    packageId: 'com.siuplug.arisan',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.siuplug.arisan',
    category: 'Keuangan · Pengelolaan Grup Arisan',
    effectiveDate: '1 Januari 2025',
    lastUpdated: '30 November 2026',
    dataModelSummary: 'Data Lokal & Sinkronisasi Grup Online Opsional',
    englishSummary:
      'Arisan stores group rosters, contribution statuses, and draw history locally or via optional online sync so group members can view transparent results. Sharing recaps to WhatsApp occurs strictly upon explicit user action. We do not sell user data.',
    permissions: [
      {
        name: 'Internet & Status Jaringan',
        purpose: 'Digunakan untuk mode grup arisan online agar anggota dapat memantau status setoran dan hasil kocokan secara langsung.',
      },
      {
        name: 'Berbagi ke Aplikasi Lain (Intent Sistem)',
        purpose: 'Memungkinkan admin membagikan ringkasan pemenang atau status setoran ke WhatsApp hanya ketika pengguna menekan tombol Bagikan.',
      },
    ],
    sections: [
      {
        heading: '1. Informasi yang Kami Kumpulkan',
        paragraphs: [
          'Arisan - Catat & Kocok Arisan dirancang agar pengelola arisan keluarga, teman, RT/RW, maupun rekan kantor dapat mencatat setoran dan mengocok pemenang secara adil tanpa mengumpulkan informasi sensitif yang tidak diperlukan.',
        ],
        bullets: [
          'Data Grup Arisan: nama kelompok arisan, nominal iuran, daftar nama anggota (sesuai yang Anda ketikkan), status lunas/belum, catatan putaran, dan riwayat pemenang kocokan.',
          'Identitas Akun (khusus Mode Online): email atau pengenal akun jika Anda mengaktifkan sinkronisasi grup arisan online agar anggota lain dapat melihat pembaruan secara real-time.',
          'Data Diagnostik Teknis: informasi crash anonim untuk membantu kami memperbaiki kesalahan teknis di berbagai tipe perangkat Android.',
        ],
      },
      {
        heading: '2. Penggunaan Informasi & Fitur Bagikan ke WhatsApp',
        paragraphs: [
          'Data yang Anda masukkan hanya dipakai untuk menampilkan daftar peserta, menghitung setoran dan tunggakan, menjalankan sistem pengundian acak, serta menyinkronkan informasi pada grup online yang Anda buat.',
          'Aplikasi ini TIDAK membaca kontak pribadi Anda secara otomatis dan TIDAK mengakses pesan WhatsApp Anda. Fitur bagikan rekap hanya menyiapkan teks ringkasan yang dikirimkan melalui aplikasi perpesanan atas tindakan langsung Anda.',
        ],
      },
      {
        heading: '3. Penyimpanan & Keamanan Data',
        paragraphs: [
          'Untuk penggunaan mode offline, data tersimpan langsung di penyimpanan lokal perangkat Anda. Untuk grup yang diaktifkan pada mode online, data disinkronkan melalui koneksi terenkripsi (HTTPS/TLS) menggunakan layanan cloud terkelola agar tetap aman dan dapat diakses oleh anggota grup yang memiliki akses.',
          'Kami tidak pernah menjual data daftar anggota arisan atau aktivitas keuangan grup Anda kepada pihak ketiga mana pun.',
        ],
      },
      {
        heading: '4. Penghapusan Data & Kendali Pengguna',
        paragraphs: [
          'Anda memiliki kendali penuh untuk mengubah atau menghapus grup arisan, daftar peserta, maupun catatan putaran langsung di dalam aplikasi. Untuk menghapus data lokal sepenuhnya, Anda juga dapat menghapus data aplikasi atau mencopot pemasangan aplikasi dari perangkat Anda.',
          'Untuk permintaan penghapusan data yang tersinkronisasi di server mode online, silakan hubungi siuplug.dev@gmail.com dengan subjek "Permintaan Hapus Data - Arisan" dan kami akan memprosesnya dalam waktu maksimal 7 hari kerja.',
        ],
      },
      {
        heading: '5. Privasi Anak & Perubahan Kebijakan',
        paragraphs: [
          'Aplikasi ini memiliki rating 3+ dan tidak mengumpulkan data pribadi anak secara sengaja. Perubahan terhadap Kebijakan Privasi akan diperbarui secara terbuka di halaman ini.',
        ],
      },
      {
        heading: '6. Hubungi Kami',
        paragraphs: [
          'Segala pertanyaan, masukan, atau permintaan terkait privasi pada aplikasi Arisan dapat dikirimkan ke Siuplug Dev. melalui siuplug.dev@gmail.com.',
        ],
      },
    ],
  },
  {
    slug: 'tory-inventaris-rumah',
    appTitle: 'Tory - Inventaris Rumah',
    packageId: 'com.tory.inventory',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.tory.inventory',
    category: 'Produktivitas · Inventaris Rumah Tangga',
    effectiveDate: '1 Januari 2026',
    lastUpdated: '30 November 2026',
    dataModelSummary: 'Arsitektur Offline-First (Data di Perangkat Anda + Kolaborasi Opsional)',
    englishSummary:
      'Tory uses an offline-first architecture where home inventory items, photos, warranty dates, and service logs stay on your device. Camera/gallery access is used solely to attach item photos you select, and family sync is strictly optional.',
    permissions: [
      {
        name: 'Kamera & Galeri Foto (Opsional)',
        purpose: 'Mengambil atau memilih foto barang rumah tangga, kartu garansi, dan nota pembelian untuk disimpan pada catatan aset Anda.',
      },
      {
        name: 'Notifikasi Lokal (Opsional)',
        purpose: 'Mengingatkan Anda sebelum masa garansi produk berakhir atau jadwal servis berkala tiba.',
      },
      {
        name: 'Penyimpanan / Ekspor File (Opsional)',
        purpose: 'Menyimpan file cadangan atau laporan inventaris dalam format CSV atas permintaan pengguna.',
      },
    ],
    sections: [
      {
        heading: '1. Prinsip Offline-First & Data yang Anda Catat',
        paragraphs: [
          'Tory - Inventaris Rumah dibangun dengan pendekatan offline-first. Secara bawaan, seluruh catatan inventaris rumah tangga Anda disimpan secara lokal di perangkat Anda sehingga dapat diakses cepat bahkan tanpa koneksi internet.',
        ],
        bullets: [
          'Catatan Aset Rumah: nama barang, kategori ruangan (Ruang Tamu, Dapur, Kamar, Garasi, Gudang), harga dan tanggal pembelian, masa garansi, serta riwayat servis dan kontak teknisi.',
          'Foto Barang & Nota: gambar yang Anda potret atau pilih dari galeri hanya disimpan untuk keperluan dokumentasi aset Anda sendiri.',
          'Kolaborasi Keluarga (Opsional): jika Anda memilih mengaktifkan kode berbagi/sinkronisasi rumah bersama anggota keluarga, data inventaris yang dipilih akan disinkronkan secara terenkripsi hanya antar perangkat yang terhubung dengan kode keluarga Anda.',
        ],
      },
      {
        heading: '2. Penggunaan Data & Larangan Penjualan Data',
        paragraphs: [
          'Siuplug Dev. tidak memindai galeri foto Anda di latar belakang, tidak membaca data lokasi GPS rumah Anda, dan tidak pernah menjual atau membagikan daftar kepemilikan aset rumah tangga Anda kepada pihak ketiga, asuransi, maupun jaringan iklan.',
        ],
      },
      {
        heading: '3. Ekspor CSV & Pengingat Garansi',
        paragraphs: [
          'Fitur pengingat garansi bekerja menggunakan penjadwalan notifikasi lokal pada sistem Android Anda. Fitur ekspor CSV menghasilkan file langsung di perangkat Anda sehingga Anda bebas menyimpan atau membagikannya sesuai kebutuhan pribadi.',
        ],
      },
      {
        heading: '4. Kendali & Penghapusan Data',
        paragraphs: [
          'Anda dapat menghapus barang, foto, ruangan, atau seluruh catatan inventaris kapan saja langsung dari dalam aplikasi. Mencopot pemasangan aplikasi akan menghapus seluruh data lokal yang tersimpan di perangkat.',
          'Apabila Anda menggunakan fitur sinkronisasi keluarga dan ingin menghapus seluruh data cloud terkait, kirimkan permintaan melalui email ke siuplug.dev@gmail.com dengan subjek "Permintaan Hapus Data - Tory".',
        ],
      },
      {
        heading: '5. Privasi Anak & Kontak Pengembang',
        paragraphs: [
          'Tory cocok untuk penggunaan rumah tangga (Rating 3+) dan tidak mengumpulkan data pribadi anak secara sengaja. Jika ada pertanyaan mengenai privasi data inventaris Anda, hubungi kami di siuplug.dev@gmail.com.',
        ],
      },
    ],
  },
  {
    slug: 'iniapa-cari-tahu-biar-sehat',
    appTitle: 'IniApa : Cari tahu biar sehat',
    packageId: 'com.iniapa.app',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.iniapa.app',
    category: 'Gaya Hidup · Pemindai Gizi & Komposisi',
    effectiveDate: '1 Januari 2026',
    lastUpdated: '30 November 2026',
    dataModelSummary: 'Pindai Barcode & Foto Kemasan untuk Analisis Gizi (Nutri-Grade)',
    englishSummary:
      'IniApa uses your device camera solely to scan product barcodes or photograph nutrition labels when initiated by you. Shopping notes and favorites stay personal, while optional community reviews are posted only when explicitly submitted.',
    permissions: [
      {
        name: 'Kamera',
        purpose: 'Memindai barcode kemasan makanan/minuman dan memotret tabel informasi nilai gizi atau komposisi bahan untuk dianalisis.',
      },
      {
        name: 'Internet & Status Jaringan',
        purpose: 'Mencocokkan data barcode produk, menganalisis informasi nilai gizi & zat aditif, serta memuat opini komunitas warga.',
      },
    ],
    sections: [
      {
        heading: '1. Informasi yang Kami Kumpulkan',
        paragraphs: [
          'IniApa : Cari tahu biar sehat membantu Anda memahami kandungan gula, garam, lemak jenuh, zat aditif, dan skor Nutri-Grade pada makanan kemasan. Data yang diproses terbatas pada kebutuhan analisis produk dan pengalaman personal Anda:',
        ],
        bullets: [
          'Barcode & Foto Kemasan: kode batang (barcode) atau foto tabel gizi/komposisi yang Anda ambil secara aktif untuk diidentifikasi kandungan nutrisinya.',
          'Catatan Belanja & Preferensi Personal: daftar produk favorit, produk yang ingin dihindari, serta riwayat pemindaian Anda.',
          'Opini Komunitas (Opsional): ulasan atau komentar produk yang secara sukarela Anda tulis untuk dibagikan kepada pengguna lain.',
          'Diagnostik Teknis: informasi error/crash anonim guna meningkatkan akurasi pemindaian dan performa aplikasi.',
        ],
      },
      {
        heading: '2. Penggunaan Kamera & Pemrosesan Gambar',
        paragraphs: [
          'Akses kamera hanya aktif saat Anda membuka fitur pemindai barcode atau pemotretan kemasan di dalam aplikasi. IniApa tidak pernah merekam atau mengambil gambar di latar belakang.',
          'Foto tabel nutrisi atau komposisi yang dikirimkan untuk pembacaan teks (OCR/analisis gizi) hanya digunakan untuk mengekstrak informasi produk makanan/minuman dan menyempurnakan basis data gizi produk, bukan untuk mengidentifikasi individu.',
        ],
      },
      {
        heading: '3. Disclaimer Informasi Kesehatan & Nutrisi',
        paragraphs: [
          'Skor Nutri-Grade, ringkasan komposisi, dan opini komunitas yang ditampilkan di IniApa bersifat informatif sebagai panduan belanja harian, bukan pengganti saran, diagnosis, atau rekomendasi medis profesional. Selalu periksa label kemasan asli terutama jika Anda memiliki alergi makanan tertentu.',
        ],
      },
      {
        heading: '4. Keamanan, Retensi & Penghapusan Data',
        paragraphs: [
          'Komunikasi antara aplikasi dan server analisis gizi dilindungi dengan enkripsi HTTPS/TLS. Kami tidak menjual riwayat pemindaian atau daftar belanja Anda kepada pihak ketiga.',
          'Anda dapat menghapus catatan belanja dan riwayat pemindaian langsung dari aplikasi, atau meminta penghapusan akun beserta opini komunitas yang pernah Anda kirimkan dengan menghubungi siuplug.dev@gmail.com (subjek: "Permintaan Hapus Data - IniApa").',
        ],
      },
      {
        heading: '5. Privasi Anak & Kontak Pengembang',
        paragraphs: [
          'Aplikasi ini memiliki rating konten 3+ dan tidak secara sengaja mengumpulkan informasi pribadi dari anak di bawah 13 tahun. Untuk pertanyaan privasi atau koreksi data produk, hubungi Siuplug Dev. di siuplug.dev@gmail.com.',
        ],
      },
    ],
  },
  {
    slug: 'fullscreen-browser',
    appTitle: 'Fullscreen Browser',
    packageId: 'com.siuplug.fullscreenbrowser',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.siuplug.fullscreenbrowser',
    category: 'Utilitas · Browser Layar Penuh & Kios',
    effectiveDate: '1 Januari 2025',
    lastUpdated: '30 November 2026',
    dataModelSummary: 'Nol Pelacakan · Riwayat & Bookmark 100% Lokal di Perangkat',
    englishSummary:
      'Fullscreen Browser does not collect, log, or transmit your browsing history, bookmarks, or visited URLs to Siuplug Dev. servers. All bookmarks and display settings remain strictly local on your Android device.',
    permissions: [
      {
        name: 'Internet & Status Jaringan',
        purpose: 'Memuat halaman web, dasbor, aplikasi web, atau tampilan kios sesuai URL yang Anda buka.',
      },
      {
        name: 'Jaga Layar Tetap Aktif (Wake Lock — Opsional)',
        purpose: 'Mencegah layar perangkat mati otomatis saat pengguna mengaktifkan mode tampilan dasbor, POS, atau papan informasi.',
      },
    ],
    sections: [
      {
        heading: '1. Komitmen Privasi Tanpa Pelacakan',
        paragraphs: [
          'Fullscreen Browser dirancang sebagai penampil web layar penuh yang minimalis dan menghormati privasi Anda. Siuplug Dev. TIDAK mengumpulkan, merekam, memantau, atau mengirimkan URL yang Anda kunjungi, riwayat penjelajahan, maupun konten halaman web ke server kami.',
        ],
        bullets: [
          'Bookmark & URL Cepat: disimpan 100% secara lokal pada penyimpanan internal perangkat Android Anda.',
          'Preferensi Tampilan: pengaturan tema terang/gelap, posisi tombol asisten mengambang, dan mode layar tetap aktif hanya tersimpan lokal di perangkat.',
          'Tanpa Registrasi Akun: Anda dapat menggunakan seluruh fitur Fullscreen Browser tanpa masuk atau memberikan alamat email maupun nomor telepon.',
        ],
      },
      {
        heading: '2. Interaksi dengan Situs Web Pihak Ketiga',
        paragraphs: [
          'Sebagai aplikasi peramban (browser), Fullscreen Browser terhubung langsung ke situs web atau aplikasi web yang alamatnya Anda masukkan. Situs web pihak ketiga tersebut dapat menggunakan cookie, penyimpanan web (localStorage), atau kebijakan privasinya masing-masing di luar kendali Siuplug Dev.',
          'Kami menyarankan Anda untuk meninjau kebijakan privasi dari setiap situs web atau layanan pihak ketiga yang Anda akses melalui Fullscreen Browser.',
        ],
      },
      {
        heading: '3. Menghapus Data Penjelajahan',
        paragraphs: [
          'Karena seluruh data penjelajahan, cookie situs, cache WebView, dan daftar bookmark disimpan secara lokal di perangkat Anda, Anda dapat menghapusnya kapan saja melalui menu pengaturan aplikasi atau melalui Pengaturan Android → Aplikasi → Fullscreen Browser → Hapus Data.',
        ],
      },
      {
        heading: '4. Privasi Anak & Perubahan Kebijakan',
        paragraphs: [
          'Fullscreen Browser tidak mengumpulkan data pribadi apa pun dari pengguna dari segala usia (Rating 3+). Jika ada pembaruan terkait kebijakan privasi pada rilis mendatang, perubahan akan diumumkan di halaman ini beserta tanggal pembaruannya.',
        ],
      },
      {
        heading: '5. Kontak Pengembang',
        paragraphs: [
          'Jika Anda memiliki pertanyaan tentang privasi atau keamanan Fullscreen Browser, silakan hubungi Siuplug Dev. melalui email resmi siuplug.dev@gmail.com.',
        ],
      },
    ],
  },
];

export function getPrivacyPolicyBySlug(slug: string | null | undefined): AppPrivacyPolicy {
  if (slug) {
    const found = APP_PRIVACY_POLICIES.find(
      (p) => p.slug.toLowerCase() === slug.trim().toLowerCase()
    );
    if (found) return found;
  }
  return APP_PRIVACY_POLICIES[0];
}

export function getPrivacyPolicyByPackageId(packageId: string): AppPrivacyPolicy | undefined {
  return APP_PRIVACY_POLICIES.find((p) => p.packageId === packageId);
}
