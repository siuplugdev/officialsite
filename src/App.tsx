import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TopBar, type NavSectionId } from './components/TopBar';
import { AppImage } from './components/AppImage';
import { AppDetailModal } from './components/AppDetailModal';
import { AppIconBadge, AppPreviewMedia } from './components/AppPreviewMedia';
import { PrivacyPolicyCenter } from './components/PrivacyPolicyCenter';
import {
  DEV_LOGO_PATH,
  EDITORIAL_COMMUNITY_PATH,
  EDITORIAL_HERO_PATH,
  EDITORIAL_HOME_HEALTH_PATH,
  INQUIRY_TOPICS,
  OFFICIAL_APPS,
  OFFICIAL_SITE_URL,
  PLAY_STORE_DEVELOPER_URL,
  STUDIO_CONTACT_EMAIL,
  validateInquiryForm,
  type AppCategory,
  type AppListing,
  type InquiryFormValues,
  type InquiryTopic,
} from './data/apps';
import {
  APP_PRIVACY_POLICIES,
  getPrivacyPolicyByPackageId,
  getPrivacyPolicyBySlug,
} from './data/privacyPolicies';

const ENGINEERING_PRINCIPLES = [
  {
    index: '01.',
    title: 'Ringkas dan Tepat Guna',
    detail:
      'Setiap produk berangkat dari kebutuhan nyata sehari-hari—mulai dari transparansi kas RT/RW, inventaris barang rumah, literasi gizi kemasan, hingga browser layar penuh untuk kios dan dasbor.',
  },
  {
    index: '02.',
    title: 'Ringan di Semua Perangkat Android',
    detail:
      'Ukuran unduhan dan konsumsi daya dijaga tetap efisien agar lancar digunakan di berbagai spesifikasi ponsel Android, termasuk dukungan offline-first saat koneksi terbatas.',
  },
  {
    index: '03.',
    title: 'Antarmuka Bersih Tanpa Distraksi',
    detail:
      'Fokus pada keterbacaan, navigasi yang langsung dipahami sejak pertama dibuka, serta pengalaman harian yang tenang bagi seluruh anggota keluarga maupun pengurus komunitas.',
  },
  {
    index: '04.',
    title: 'Pembaruan Berbasis Masukan Pengguna',
    detail:
      'Setiap saran dan laporan bug yang masuk melalui halaman ini maupun Google Play menjadi dasar penyempurnaan stabilitas pada rilis berikutnya.',
  },
] as const;

function parsePrivacyRoute(
  pathname: string,
  hashValue: string
): { isPrivacy: boolean; slug: string } {
  const cleanPath = pathname.replace(/\/+$/, '').replace(/^\/+/, '');
  if (cleanPath === 'privacy' || cleanPath === 'privasi') {
    return { isPrivacy: true, slug: APP_PRIVACY_POLICIES[0].slug };
  }
  if (cleanPath.startsWith('privacy/')) {
    const slug = cleanPath.slice('privacy/'.length);
    return { isPrivacy: true, slug: getPrivacyPolicyBySlug(slug).slug };
  }

  const normalizedHash = hashValue.replace(/^#/, '').trim();
  if (normalizedHash === 'privacy' || normalizedHash === 'privasi') {
    return { isPrivacy: true, slug: APP_PRIVACY_POLICIES[0].slug };
  }
  if (normalizedHash.startsWith('privacy/')) {
    const slug = normalizedHash.slice('privacy/'.length);
    return { isPrivacy: true, slug: getPrivacyPolicyBySlug(slug).slug };
  }
  return { isPrivacy: false, slug: APP_PRIVACY_POLICIES[0].slug };
}

function buildMailtoHref(values: InquiryFormValues): string {
  const subjectParts: string[] = [values.topic];
  if (values.appName) subjectParts.push(values.appName);
  const subject = `[Siuplug Dev] ${subjectParts.join(' — ')}`;
  const body = [
    `Nama: ${values.senderName}`,
    `Email: ${values.senderEmail}`,
    `Topik: ${values.topic}`,
    `Aplikasi: ${values.appName || 'Umum / Seluruh Studio'}`,
    '',
    'Pesan:',
    values.message,
  ].join('\n');

  return `mailto:${STUDIO_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function StudioWebsiteContent() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parsePrivacyRoute(window.location.pathname, window.location.hash)
      : { isPrivacy: false, slug: APP_PRIVACY_POLICIES[0].slug };

  const [viewMode, setViewMode] = useState<'public' | 'privacy'>(
    initialRoute.isPrivacy ? 'privacy' : 'public'
  );
  const [activePrivacySlug, setActivePrivacySlug] = useState<string>(initialRoute.slug);
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | AppCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState<AppListing | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  // Sync URL route (/privacy/<slug> and #privacy/<slug>) with browser back/forward
  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parsePrivacyRoute(window.location.pathname, window.location.hash);
      if (parsed.isPrivacy) {
        setViewMode('privacy');
        setActivePrivacySlug(parsed.slug);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setViewMode('public');
      }
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  // Static contact form composer (opens mailto + provides copy fallback)
  const [inquiryForm, setInquiryForm] = useState<InquiryFormValues>({
    senderName: '',
    senderEmail: '',
    topic: 'Masukan Aplikasi',
    appName: '',
    message: '',
  });
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [composedMail, setComposedMail] = useState<{
    mailtoHref: string;
    plainSummary: string;
  } | null>(null);
  const [draftCopied, setDraftCopied] = useState(false);

  const activeCategories = useMemo(() => {
    const present = Array.from(new Set(OFFICIAL_APPS.map((a) => a.category)));
    return ['Semua', ...present] as Array<'Semua' | AppCategory>;
  }, []);

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OFFICIAL_APPS.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.packageId.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const showSpotlight =
    selectedCategory === 'Semua' && !searchQuery.trim() && filteredApps.length >= 2;
  const flagshipApp = showSpotlight ? filteredApps[0] : null;
  const gridApps = showSpotlight ? filteredApps.slice(1) : filteredApps;

  const openPrivacyPolicy = useCallback((slug?: string) => {
    const target = getPrivacyPolicyBySlug(slug);
    setSelectedApp(null);
    setActivePrivacySlug(target.slug);
    setViewMode('privacy');
    if (typeof window !== 'undefined') {
      const isOfficialHost =
        window.location.hostname === 'siuplug-dev.web.app' ||
        window.location.hostname === 'siuplug-dev.firebaseapp.com';
      if (isOfficialHost) {
        const nextPath = `/privacy/${target.slug}`;
        if (window.location.pathname !== nextPath) {
          window.history.pushState(null, '', nextPath);
        }
      } else {
        const nextHash = `#privacy/${target.slug}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateSection = useCallback(
    (sectionId: NavSectionId) => {
      if (sectionId === 'privasi') {
        openPrivacyPolicy(activePrivacySlug);
        return;
      }
      setViewMode('public');
      if (typeof window !== 'undefined') {
        const isPrivacyPath =
          window.location.pathname.startsWith('/privacy') ||
          window.location.pathname.startsWith('/privasi');
        if (isPrivacyPath) {
          const nextUrl = sectionId === 'beranda' ? '/' : `/#${sectionId}`;
          window.history.pushState(null, '', nextUrl);
        } else if (window.location.hash.startsWith('#privacy')) {
          window.history.pushState(null, '', `#${sectionId}`);
        }
      }
      requestAnimationFrame(() => {
        if (sectionId === 'beranda') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    },
    [activePrivacySlug, openPrivacyPolicy]
  );

  const handleFeedbackForApp = (appTitle: string) => {
    setSelectedApp(null);
    setInquiryForm((prev) => ({
      ...prev,
      topic: 'Masukan Aplikasi',
      appName: appTitle,
    }));
    navigateSection('kontak');
  };

  const handlePrivacyRequestForApp = (appTitle: string) => {
    setInquiryForm((prev) => ({
      ...prev,
      topic: 'Lainnya',
      appName: appTitle,
      message:
        prev.message ||
        `Halo Siuplug Dev., saya ingin mengajukan pertanyaan atau permintaan penghapusan data terkait aplikasi ${appTitle}.`,
    }));
    navigateSection('kontak');
  };

  const openAppByPackageId = (packageId: string) => {
    const found = OFFICIAL_APPS.find((item) => item.packageId === packageId);
    if (found) setSelectedApp(found);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT_EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleCopyDraft = async () => {
    if (!composedMail) return;
    try {
      await navigator.clipboard.writeText(composedMail.plainSummary);
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 2400);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryError(null);
    setDraftCopied(false);

    const check = validateInquiryForm(inquiryForm);
    if (!check.valid || !check.sanitized) {
      setInquiryError(check.error || 'Data pesan tidak valid.');
      setComposedMail(null);
      return;
    }

    const mailtoHref = buildMailtoHref(check.sanitized);
    const plainSummary = [
      `Kepada: ${STUDIO_CONTACT_EMAIL}`,
      `Subjek: [Siuplug Dev] ${check.sanitized.topic}${check.sanitized.appName ? ` — ${check.sanitized.appName}` : ''}`,
      `Dari: ${check.sanitized.senderName} (${check.sanitized.senderEmail})`,
      '',
      check.sanitized.message,
    ].join('\n');

    setComposedMail({ mailtoHref, plainSummary });
    window.location.href = mailtoHref;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#09090B]">
      <TopBar activeView={viewMode} onNavigateSection={navigateSection} />

      <main className="flex-1">
        {viewMode === 'privacy' ? (
          <PrivacyPolicyCenter
            activeSlug={activePrivacySlug}
            onSelectPolicy={(slug) => openPrivacyPolicy(slug)}
            onBackHome={() => navigateSection('beranda')}
            onOpenContactForPrivacy={handlePrivacyRequestForApp}
          />
        ) : (
          <>
            {/* Section 1: Editorial Studio Hero */}
            <section id="beranda" className="bg-white border-b border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-200 shrink-0">
                        <AppImage
                          src={DEV_LOGO_PATH}
                          alt="Logo resmi Siuplug Dev."
                          title="Siuplug Dev."
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs font-medium text-gray-500">
                        Siuplug Dev. · Studio Aplikasi Android · Google Play Resmi
                      </p>
                    </div>

                    <h1 className="font-display text-[clamp(2.35rem,4vw,3.5rem)] font-extrabold tracking-tight text-gray-950 leading-[1.08] text-balance">
                      Merancang aplikasi Android yang ringkas, jujur, dan berguna setiap hari.
                    </h1>

                    <p className="mt-6 text-[16px] text-gray-600 leading-relaxed max-w-xl">
                      Siuplug Dev. adalah studio pengembang independen yang membangun aplikasi Android untuk manajemen komunitas RT/RW, pengelolaan arisan transparan, inventaris rumah tangga, literasi gizi keluarga, dan utilitas layar penuh di Google Play Store.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-5">
                      <a
                        href="#karya"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateSection('karya');
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors whitespace-nowrap"
                      >
                        <span>Lihat Portofolio Aplikasi</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <a
                        href={PLAY_STORE_DEVELOPER_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-800 hover:text-[#01875F] transition-colors whitespace-nowrap"
                      >
                        <span>Buka Halaman Google Play</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6 flex items-center">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm">
                      <AppImage
                        src={EDITORIAL_HERO_PATH}
                        alt="Suasana meja kerja studio pengembang aplikasi mobile Siuplug Dev."
                        title="Siuplug Dev. Studio"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Full-Width 4-Column Studio Facts Strip */}
                <div className="mt-14 pt-8 border-t border-gray-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-gray-200">
                  <div className="lg:pr-6">
                    <div className="font-display text-2xl font-bold text-gray-950 tabular-nums">
                      {OFFICIAL_APPS.length} Aplikasi
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Aktif di Google Play Store</div>
                  </div>
                  <div className="lg:px-6">
                    <div className="font-display text-2xl font-bold text-gray-950">Android</div>
                    <div className="text-xs text-gray-500 mt-1">Fokus Ekosistem Mobile</div>
                  </div>
                  <div className="lg:px-6">
                    <div className="font-display text-2xl font-bold text-gray-950">Gratis</div>
                    <div className="text-xs text-gray-500 mt-1">Siap Diunduh Langsung</div>
                  </div>
                  <div className="lg:pl-6">
                    <div className="font-display text-2xl font-bold text-gray-950">Independen</div>
                    <div className="text-xs text-gray-500 mt-1">Dikembangkan Siuplug Dev.</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: App Portfolio Showcase (#karya) */}
            <section id="karya" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#01875F] mb-2">
                    Portofolio Google Play Resmi
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-950 tracking-tight text-balance">
                    {OFFICIAL_APPS.length} aplikasi aktif buatan Siuplug Dev.
                  </h2>
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari aplikasi..."
                    aria-label="Cari aplikasi Siuplug Dev"
                    className="w-full rounded-lg border border-gray-300 bg-white pl-10 pr-4 py-2.5 text-sm text-gray-950 placeholder:text-gray-400 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                  />
                </div>
              </div>

              {/* Category Filter Segmented Control */}
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-gray-200/65 rounded-lg mb-10"
                role="tablist"
                aria-label="Filter kategori karya"
              >
                {activeCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-white text-gray-950 shadow-sm'
                        : 'text-gray-600 hover:text-gray-950'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredApps.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-xl p-10 text-center space-y-3">
                  <p className="text-sm font-semibold text-gray-950">
                    Tidak ada aplikasi yang sesuai dengan pencarian Anda.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('Semua');
                      setSearchQuery('');
                    }}
                    className="text-sm font-semibold text-[#01875F] hover:underline cursor-pointer"
                  >
                    Tampilkan Semua Aplikasi
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Asymmetric Flagship Feature Card */}
                  {flagshipApp && (
                    <article className="bg-white border border-gray-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                      <button
                        type="button"
                        onClick={() => setSelectedApp(flagshipApp)}
                        className="lg:col-span-7 bg-gray-100 text-left cursor-pointer group overflow-hidden"
                      >
                        <div className="aspect-[16/9] lg:aspect-auto lg:h-full w-full overflow-hidden">
                          <AppPreviewMedia
                            app={flagshipApp}
                            className="transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      </button>

                      <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                            <span className="font-semibold text-[#01875F]">Aplikasi Unggulan</span>
                            <span aria-hidden="true">·</span>
                            <span>{flagshipApp.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{flagshipApp.downloadsLabel}</span>
                          </div>

                          <div className="flex items-center gap-3.5 mb-3">
                            <AppIconBadge app={flagshipApp} size="lg" />
                            <h3 className="font-display text-2xl font-bold text-gray-950 leading-snug">
                              {flagshipApp.title}
                            </h3>
                          </div>

                          <p className="text-[15px] text-gray-600 leading-relaxed">
                            {flagshipApp.tagline}
                          </p>
                          <p className="mt-4 text-sm text-gray-500 leading-relaxed line-clamp-3">
                            {flagshipApp.description}
                          </p>
                        </div>

                        <div className="pt-5 border-t border-gray-200 space-y-4">
                          <div className="flex items-center gap-3 text-xs text-gray-500 font-mono tabular-nums">
                            <span>v{flagshipApp.version}</span>
                            <span aria-hidden="true">·</span>
                            <span>{flagshipApp.sizeMb} MB</span>
                            <span aria-hidden="true">·</span>
                            <span>Rating {flagshipApp.ratingAvg.toFixed(1)}</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3">
                            <a
                              href={flagshipApp.playStoreUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors whitespace-nowrap"
                            >
                              <span>Unduh di Play Store</span>
                              <ExternalLink className="w-4 h-4" />
                            </a>
                            <button
                              type="button"
                              onClick={() => setSelectedApp(flagshipApp)}
                              className="px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Galeri & Detail
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                openPrivacyPolicy(
                                  getPrivacyPolicyByPackageId(flagshipApp.packageId)?.slug ||
                                    flagshipApp.slug
                                )
                              }
                              className="text-xs font-semibold text-gray-500 hover:text-[#01875F] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Kebijakan Privasi
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  )}

                  {/* Remaining Apps in Balanced Grid */}
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 ${
                      gridApps.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
                    } gap-6`}
                  >
                    {gridApps.map((item) => (
                      <article
                        key={item.id}
                        className="group bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedApp(item)}
                          className="text-left flex-1 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01875F]"
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden bg-gray-100 border-b border-gray-100">
                            <AppPreviewMedia
                              app={item}
                              className="transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          </div>

                          <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                              <span>{item.category}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{item.downloadsLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{item.sizeMb} MB</span>
                            </div>

                            <div className="flex items-center gap-3 mb-2.5">
                              <AppIconBadge app={item} size="md" />
                              <h3 className="font-display text-base font-bold text-gray-950 group-hover:text-[#01875F] transition-colors leading-snug">
                                {item.title}
                              </h3>
                            </div>

                            <p className="text-sm text-gray-600 leading-relaxed flex-1">
                              {item.tagline}
                            </p>
                          </div>
                        </button>

                        <div className="px-6 py-4 bg-[#FAFAFA] border-t border-gray-200 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => setSelectedApp(item)}
                              className="text-xs font-semibold text-gray-700 hover:text-gray-950 transition-colors cursor-pointer"
                            >
                              Galeri & Detail
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                openPrivacyPolicy(
                                  getPrivacyPolicyByPackageId(item.packageId)?.slug || item.slug
                                )
                              }
                              className="text-xs font-medium text-gray-500 hover:text-[#01875F] transition-colors cursor-pointer"
                            >
                              Privasi
                            </button>
                          </div>
                          <a
                            href={item.playStoreUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] transition-colors"
                          >
                            <span>Google Play</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Section 2B: Editorial Lifestyle Showcase */}
            <section className="bg-white border-t border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
                <div className="max-w-2xl mb-12">
                  <p className="text-xs font-medium text-[#01875F] mb-2">
                    Dampak Nyata Sehari-hari
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-950 tracking-tight text-balance">
                    Dirancang dekat dengan ritme komunitas dan keluarga Indonesia.
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <figure className="space-y-4">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
                      <AppImage
                        src={EDITORIAL_COMMUNITY_PATH}
                        alt="Warga lingkungan bertetangga berdiskusi santai menggunakan aplikasi Kelola dan Arisan"
                        title="Komunitas & Arisan"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="space-y-2.5 pt-1">
                      <p className="text-xs font-medium text-gray-500">
                        Komunitas & Keuangan Bersama · Kelola · Arisan
                      </p>
                      <h3 className="font-display text-xl font-bold text-gray-950">
                        Transparansi kas RT/RW dan arisan tanpa catatan kertas tercecer
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Mulai dari laporan iuran warga dan surat-menyurat RT di Kelola hingga pengocokan arisan adil yang bisa langsung dibagikan ke grup WhatsApp melalui Arisan.
                      </p>
                      <div className="pt-1 flex flex-wrap items-center gap-5 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => openAppByPackageId('com.siuplug.kelolart')}
                          className="text-[#01875F] hover:text-[#016E4D] hover:underline cursor-pointer"
                        >
                          Lihat Kelola →
                        </button>
                        <button
                          type="button"
                          onClick={() => openAppByPackageId('com.siuplug.arisan')}
                          className="text-[#01875F] hover:text-[#016E4D] hover:underline cursor-pointer"
                        >
                          Lihat Arisan →
                        </button>
                      </div>
                    </figcaption>
                  </figure>

                  <figure className="space-y-4">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
                      <AppImage
                        src={EDITORIAL_HOME_HEALTH_PATH}
                        alt="Keluarga modern menata dapur dan memindai label gizi makanan dengan IniApa dan Tory"
                        title="Rumah Rapi & Keluarga Sehat"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="space-y-2.5 pt-1">
                      <p className="text-xs font-medium text-gray-500">
                        Rumah Tangga & Gaya Hidup Sehat · Tory · IniApa
                      </p>
                      <h3 className="font-display text-xl font-bold text-gray-950">
                        Aset rumah terdata rapi, pilihan makanan keluarga lebih cermat
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Pantau lokasi barang, garansi, dan jadwal servis rumah di Tory, serta cek cepat kandungan gula, zat aditif, dan Nutri-Grade produk kemasan lewat IniApa.
                      </p>
                      <div className="pt-1 flex flex-wrap items-center gap-5 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => openAppByPackageId('com.tory.inventory')}
                          className="text-[#01875F] hover:text-[#016E4D] hover:underline cursor-pointer"
                        >
                          Lihat Tory →
                        </button>
                        <button
                          type="button"
                          onClick={() => openAppByPackageId('com.iniapa.app')}
                          className="text-[#01875F] hover:text-[#016E4D] hover:underline cursor-pointer"
                        >
                          Lihat IniApa →
                        </button>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </section>

            {/* Section 3: Studio Story & Engineering Principles */}
            <section id="tentang" className="bg-[#111315] text-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                  <div className="lg:col-span-5 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-white/15 shrink-0">
                        <AppImage
                          src={DEV_LOGO_PATH}
                          alt="Logo Siuplug Dev."
                          title="Siuplug Dev."
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs font-medium text-[#34D399] tracking-wide">
                        Tentang Siuplug Dev.
                      </p>
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-balance">
                      Studio kecil dengan perhatian penuh pada setiap detail aplikasi.
                    </h2>
                    <p className="text-[15px] text-gray-300 leading-relaxed tracking-[0.01em]">
                      Di Siuplug Dev., kami percaya perangkat lunak terbaik tidak perlu rumit. Dari membantu pengurus lingkungan mengelola kas dan surat warga di Kelola, mencatat setoran dan mengocok arisan secara transparan di Arisan, merapikan aset keluarga lewat Tory, membaca nutrisi kemasan di IniApa, hingga menghadirkan tampilan kios tanpa gangguan lewat Fullscreen Browser—setiap aplikasi dirancang agar langsung bekerja nyata.
                    </p>

                    <div className="pt-4">
                      <a
                        href={PLAY_STORE_DEVELOPER_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#34D399] transition-colors"
                      >
                        <span>Lihat seluruh aplikasi di Google Play Store</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div id="prinsip" className="lg:col-span-7 divide-y divide-white/10">
                    {ENGINEERING_PRINCIPLES.map((item) => (
                      <div key={item.index} className="py-6 first:pt-0 last:pb-0">
                        <h3 className="font-display text-lg font-semibold text-white tracking-tight">
                          <span className="font-mono text-[#34D399] mr-3 tabular-nums">
                            {item.index}
                          </span>
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-gray-400 leading-relaxed pl-0 sm:pl-10">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4: Static Official Contact & Support Section */}
            <section id="kontak" className="bg-white border-t border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-5 space-y-6">
                    <div>
                      <p className="text-xs font-medium text-[#01875F] mb-2">Hubungi Studio</p>
                      <h2 className="font-display text-3xl font-bold text-gray-950 tracking-tight text-balance">
                        Punya saran fitur, laporan bug, atau ide kerja sama?
                      </h2>
                      <p className="mt-4 text-[15px] text-gray-600 leading-relaxed">
                        Kirim pesan langsung melalui aplikasi email Anda ke tim Siuplug Dev., atau salin alamat email resmi kami di bawah ini.
                      </p>
                    </div>

                    <dl className="pt-6 border-t border-gray-200 space-y-4 text-sm">
                      <div>
                        <dt className="text-xs text-gray-500">Email Resmi Pengembang</dt>
                        <dd className="mt-1 flex flex-wrap items-center gap-3">
                          <a
                            href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                            className="inline-flex items-center gap-2 font-medium text-gray-950 hover:text-[#01875F] transition-colors"
                          >
                            <Mail className="w-4 h-4 text-[#01875F]" />
                            <span>{STUDIO_CONTACT_EMAIL}</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-950 transition-colors cursor-pointer"
                          >
                            {emailCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#01875F]" />
                                <span className="text-[#01875F]">Disalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Salin</span>
                              </>
                            )}
                          </button>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Situs Web Resmi</dt>
                        <dd className="mt-1">
                          <a
                            href={OFFICIAL_SITE_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-gray-950 hover:text-[#01875F] transition-colors"
                          >
                            <span>siuplug-dev.web.app</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Halaman Google Play Developer</dt>
                        <dd className="mt-1">
                          <a
                            href={PLAY_STORE_DEVELOPER_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-gray-950 hover:text-[#01875F] transition-colors"
                          >
                            <span>Siuplug Dev. di Google Play</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">
                          Kebijakan Privasi Resmi ({APP_PRIVACY_POLICIES.length} Aplikasi)
                        </dt>
                        <dd className="mt-2 flex flex-col gap-1.5">
                          {APP_PRIVACY_POLICIES.map((policy) => (
                            <button
                              key={policy.slug}
                              type="button"
                              onClick={() => openPrivacyPolicy(policy.slug)}
                              className="inline-flex items-center gap-2 text-left text-xs font-medium text-gray-700 hover:text-[#01875F] transition-colors cursor-pointer"
                            >
                              <ShieldCheck className="w-3.5 h-3.5 text-[#01875F] shrink-0" />
                              <span>{policy.appTitle}</span>
                            </button>
                          ))}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="lg:col-span-7">
                    <form
                      onSubmit={handleInquirySubmit}
                      className="bg-[#FAFAFA] border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="senderName"
                            className="block text-xs font-semibold text-gray-700 mb-1.5"
                          >
                            Nama Anda
                          </label>
                          <input
                            id="senderName"
                            type="text"
                            value={inquiryForm.senderName}
                            onChange={(e) =>
                              setInquiryForm((p) => ({ ...p, senderName: e.target.value }))
                            }
                            maxLength={80}
                            placeholder="Nama lengkap"
                            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                            required
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="senderEmail"
                            className="block text-xs font-semibold text-gray-700 mb-1.5"
                          >
                            Alamat Email
                          </label>
                          <input
                            id="senderEmail"
                            type="email"
                            value={inquiryForm.senderEmail}
                            onChange={(e) =>
                              setInquiryForm((p) => ({ ...p, senderEmail: e.target.value }))
                            }
                            maxLength={254}
                            placeholder="nama@email.com"
                            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="inquiryTopic"
                            className="block text-xs font-semibold text-gray-700 mb-1.5"
                          >
                            Topik
                          </label>
                          <select
                            id="inquiryTopic"
                            value={inquiryForm.topic}
                            onChange={(e) =>
                              setInquiryForm((p) => ({
                                ...p,
                                topic: e.target.value as InquiryTopic,
                              }))
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                          >
                            {INQUIRY_TOPICS.map((topic) => (
                              <option key={topic} value={topic}>
                                {topic}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="inquiryApp"
                            className="block text-xs font-semibold text-gray-700 mb-1.5"
                          >
                            Aplikasi Terkait (Opsional)
                          </label>
                          <select
                            id="inquiryApp"
                            value={inquiryForm.appName}
                            onChange={(e) =>
                              setInquiryForm((p) => ({ ...p, appName: e.target.value }))
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                          >
                            <option value="">Umum / Seluruh Studio</option>
                            {OFFICIAL_APPS.map((app) => (
                              <option key={app.id} value={app.title}>
                                {app.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="inquiryMessage"
                          className="block text-xs font-semibold text-gray-700 mb-1.5"
                        >
                          Pesan Anda
                        </label>
                        <textarea
                          id="inquiryMessage"
                          value={inquiryForm.message}
                          onChange={(e) =>
                            setInquiryForm((p) => ({ ...p, message: e.target.value }))
                          }
                          maxLength={1500}
                          rows={4}
                          placeholder="Tuliskan masukan, kendala yang dialami, atau detail kolaborasi yang Anda ajukan..."
                          className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                          required
                        />
                      </div>

                      {inquiryError && (
                        <div className="rounded-lg px-4 py-3 text-sm border bg-red-50 border-red-200 text-red-800">
                          {inquiryError}
                        </div>
                      )}

                      {composedMail && (
                        <div className="rounded-xl px-4 py-3.5 text-sm border bg-[#E6F4EF] border-[#01875F]/25 text-[#016E4D] space-y-2.5">
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                            <span>
                              Draf email telah disiapkan untuk dikirim ke{' '}
                              <span className="font-semibold">{STUDIO_CONTACT_EMAIL}</span>. Jika
                              aplikasi email Anda belum terbuka otomatis, gunakan tombol di bawah.
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2.5 pl-6">
                            <a
                              href={composedMail.mailtoHref}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#01875F] rounded-md hover:bg-[#016E4D] transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              <span>Buka Aplikasi Email</span>
                            </a>
                            <button
                              type="button"
                              onClick={handleCopyDraft}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
                            >
                              {draftCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-[#01875F]" />
                                  <span className="text-[#01875F]">Draf Disalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Salin Isi Pesan</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-4 pt-1">
                        <span className="text-xs text-gray-500 tabular-nums">
                          {inquiryForm.message.length}/1500 karakter
                        </span>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Kirim via Email</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-white border-t border-gray-200 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} Siuplug Dev. Studio Aplikasi Android Independen.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#karya"
              onClick={(e) => {
                e.preventDefault();
                navigateSection('karya');
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Karya
            </a>
            <a
              href="#tentang"
              onClick={(e) => {
                e.preventDefault();
                navigateSection('tentang');
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Tentang
            </a>
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                openPrivacyPolicy();
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Kebijakan Privasi
            </a>
            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                navigateSection('kontak');
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Kontak
            </a>
            <a
              href={PLAY_STORE_DEVELOPER_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-950 transition-colors"
            >
              Google Play
            </a>
          </div>
        </div>
      </footer>

      {selectedApp && (
        <AppDetailModal
          app={selectedApp}
          onClose={() => setSelectedApp(null)}
          onSendFeedbackForApp={handleFeedbackForApp}
          onOpenPrivacyPolicy={(slug) => openPrivacyPolicy(slug)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StudioWebsiteContent />
    </ErrorBoundary>
  );
}
