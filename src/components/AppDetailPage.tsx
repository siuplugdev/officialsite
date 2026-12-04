import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  getPlayStoreMedia,
  OFFICIAL_APPS,
  OFFICIAL_SITE_URL,
  type AppListing,
} from '../data/apps';
import { getPrivacyPolicyByPackageId } from '../data/privacyPolicies';
import { AppImage } from './AppImage';
import { AppIconBadge } from './AppPreviewMedia';

interface AppDetailPageProps {
  app: AppListing;
  onBackHome: () => void;
  onSelectApp: (slug: string) => void;
  onSendFeedbackForApp: (appTitle: string) => void;
  onOpenPrivacyPolicy: (slug: string) => void;
  onOpenDataDeletion: (slug: string) => void;
}

export function AppDetailPage({
  app,
  onBackHome,
  onSelectApp,
  onSendFeedbackForApp,
  onOpenPrivacyPolicy,
  onOpenDataDeletion,
}: AppDetailPageProps) {
  const matchedPolicy = getPrivacyPolicyByPackageId(app.packageId);
  const media = getPlayStoreMedia(app.packageId, app.bannerUrl);
  const gallery = media.screenshots.length > 0 ? media.screenshots : [app.bannerUrl];
  const [activeIndex, setActiveIndex] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setLinkCopied(false);
  }, [app.id]);

  const activeShot = gallery[activeIndex] || app.bannerUrl;
  const pageUrl = `${OFFICIAL_SITE_URL}/apps/${app.slug}`;
  const otherApps = OFFICIAL_APPS.filter((item) => item.id !== app.id);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = pageUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2400);
    }
  };

  return (
    <article className="relative overflow-hidden bg-gradient-to-br from-[#F4FAF7] via-[#FAFAFA] to-[#EFF6F8] min-h-[calc(100vh-4rem)]">
      {/* Ambient Liquid Glass Refraction Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[8%] w-[420px] h-[420px] rounded-full bg-emerald-500/[0.14] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[35%] -left-20 w-[380px] h-[380px] rounded-full bg-teal-400/[0.13] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-[15%] w-[360px] h-[360px] rounded-full bg-sky-300/[0.12] blur-3xl"
      />

      {/* Page Header Band */}
      <div className="relative bg-white/62 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/85 shadow-[inset_0_-1px_0_rgba(9,9,11,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 lg:py-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition-colors mb-4 sm:mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Portofolio Siuplug Dev.</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
              <AppIconBadge app={app} size="lg" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-zinc-500 mb-1">
                  <span className="font-semibold text-[#01875F]">{app.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-zinc-700 truncate max-w-[180px] sm:max-w-none">
                    {app.packageId}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">v{app.version}</span>
                </div>
                <h1 className="font-display text-xl sm:text-2xl md:text-[1.75rem] lg:text-4xl font-extrabold text-zinc-950 tracking-tight text-balance leading-tight">
                  {app.title}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
              <a
                href={app.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all whitespace-nowrap"
              >
                <span>Unduh di Google Play</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 bg-white/65 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] hover:bg-white/90 transition-all cursor-pointer whitespace-nowrap"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-4 h-4 text-[#01875F]" />
                    <span className="text-[#01875F]">Tautan Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Tautan</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column App Showcase & Specs */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 lg:gap-10 items-start">
          {/* Left Column: Interactive Screenshot Gallery + Description + Release Notes */}
          <div className="md:col-span-7 space-y-5 md:space-y-6 lg:space-y-8">
            <div className="relative rounded-2xl bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_18px_42px_-20px_rgba(9,9,11,0.16)] p-3 sm:p-4 lg:p-5 space-y-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />
              <div
                className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/80 flex items-center justify-center"
                style={{
                  backgroundColor: media.portraitShowcase
                    ? media.showcaseBg || '#F5F5F4'
                    : '#F3F4F6',
                }}
              >
                <AppImage
                  src={activeShot}
                  alt={`Tangkapan layar ${activeIndex + 1} dari ${app.title}`}
                  title={app.title}
                  accent={app.iconAccent}
                  className={
                    media.portraitShowcase
                      ? 'h-full w-auto object-contain py-2'
                      : 'w-full h-full object-contain bg-zinc-950/5'
                  }
                />
              </div>

              {gallery.length > 1 && (
                <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
                  {gallery.map((shotUrl, idx) => (
                    <button
                      key={shotUrl}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Lihat gambar ${idx + 1}`}
                      className={`h-13 sm:h-16 rounded-lg overflow-hidden border shrink-0 transition-all cursor-pointer bg-zinc-100 ${
                        idx === activeIndex
                          ? 'border-[#01875F] ring-2 ring-[#01875F]/25'
                          : 'border-white/80 opacity-75 hover:opacity-100'
                      } ${media.portraitShowcase ? 'w-9 sm:w-11' : 'w-20 sm:w-24'}`}
                    >
                      <AppImage
                        src={shotUrl}
                        alt={`Thumbnail ${idx + 1} ${app.title}`}
                        title={app.title}
                        accent={app.iconAccent}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative rounded-2xl bg-white/58 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_18px_42px_-20px_rgba(9,9,11,0.14)] p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-zinc-950 mb-2.5 sm:mb-3">
                  Tentang Aplikasi Ini
                </h2>
                <p className="text-sm sm:text-[15px] text-zinc-700 leading-relaxed whitespace-pre-line">
                  {app.description}
                </p>
              </div>

              {app.releaseNotes && (
                <div className="pt-5 sm:pt-6 border-t border-white/75">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <h2 className="font-display text-base sm:text-lg font-bold text-zinc-950">
                      Yang Baru di Google Play
                    </h2>
                    <span className="text-xs font-mono text-zinc-500 tabular-nums">
                      v{app.version}
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                    {app.releaseNotes}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Sticky App Summary Liquid Glass Card */}
          <aside className="md:col-span-5 md:sticky md:top-20 lg:top-24">
            <div className="relative rounded-2xl bg-white/58 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_20px_48px_-20px_rgba(9,9,11,0.16)] p-4 sm:p-6 lg:p-7 space-y-5 sm:space-y-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />
              <div>
                <p className="text-xs font-semibold text-[#01875F] mb-1.5">Ringkasan Aplikasi</p>
                <p className="text-sm sm:text-[15px] text-zinc-800 leading-relaxed">{app.tagline}</p>
              </div>

              <div className="grid grid-cols-3 gap-2 py-3.5 px-2 rounded-xl bg-white/45 backdrop-blur-md border border-white/80 ring-1 ring-zinc-900/[0.04] text-center">
                <div className="px-1">
                  <div className="font-display text-sm sm:text-base lg:text-lg font-bold text-zinc-950 tabular-nums">
                    {app.downloadsLabel}
                  </div>
                  <div className="text-[11px] sm:text-xs text-zinc-500 mt-0.5">Unduhan</div>
                </div>
                <div className="px-1 border-x border-zinc-200/70">
                  <div className="font-display text-sm sm:text-base lg:text-lg font-bold text-zinc-950">
                    Gratis
                  </div>
                  <div className="text-[11px] sm:text-xs text-zinc-500 mt-0.5">Google Play</div>
                </div>
                <div className="px-1">
                  <div className="font-display text-sm sm:text-base lg:text-lg font-bold text-zinc-950 tabular-nums">
                    {app.sizeMb} MB
                  </div>
                  <div className="text-[11px] sm:text-xs text-zinc-500 mt-0.5">Ukuran</div>
                </div>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                <a
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all"
                >
                  <span>Unduh di Google Play</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5">
                  <a
                    href={`/privacy/${matchedPolicy?.slug || app.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPrivacyPolicy(matchedPolicy?.slug || app.slug);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 bg-white/60 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] hover:bg-white/90 transition-all"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#01875F]" />
                    <span>Kebijakan Privasi</span>
                  </a>
                  <a
                    href={`/delete-data/${matchedPolicy?.slug || app.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenDataDeletion(matchedPolicy?.slug || app.slug);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 bg-white/60 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] hover:bg-white/90 transition-all"
                  >
                    <Trash2 className="w-4 h-4 text-zinc-500" />
                    <span>Penghapusan Data</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => onSendFeedbackForApp(app.title)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 bg-white/60 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] hover:bg-white/90 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Kirim Masukan atau Saran</span>
                </button>
              </div>

              <dl className="space-y-2 text-xs pt-3 border-t border-white/75">
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Pengembang</dt>
                  <dd className="text-zinc-800 font-medium">Siuplug Dev.</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Package ID</dt>
                  <dd className="font-mono text-zinc-800 truncate">{app.packageId}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Tautan Halaman</dt>
                  <dd className="font-mono text-zinc-700 truncate">siuplug-dev.web.app/apps/{app.slug}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Rating Konten</dt>
                  <dd className="text-zinc-800 font-medium">Rating 3+</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Other Apps Strip */}
        <section className="mt-10 sm:mt-12 lg:mt-14 pt-8 sm:pt-10 border-t border-zinc-200/80">
          <div className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
            <h2 className="font-display text-lg sm:text-xl font-bold text-zinc-950">
              Aplikasi Lainnya
            </h2>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] cursor-pointer"
            >
              <span>Semua Aplikasi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile & Tablet Compact Liquid Glass Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5 lg:hidden">
            {otherApps.map((item) => (
              <a
                key={item.id}
                href={`/apps/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectApp(item.slug);
                }}
                className="group rounded-2xl bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-14px_rgba(9,9,11,0.16)] p-3 sm:p-4 flex flex-col items-center text-center gap-2 active:scale-[0.97] hover:bg-white/80 transition-all"
              >
                <AppIconBadge app={item} size="xl" />
                <span className="font-display text-xs font-semibold text-zinc-900 leading-tight line-clamp-2">
                  {item.title}
                </span>
              </a>
            ))}
          </div>

          {/* Desktop Liquid Glass Cards */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-4">
            {otherApps.map((item) => (
              <a
                key={item.id}
                href={`/apps/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectApp(item.slug);
                }}
                className="group relative bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_14px_34px_-18px_rgba(9,9,11,0.14)] rounded-2xl p-4 flex items-start gap-3.5 hover:-translate-y-0.5 hover:bg-white/78 transition-all"
              >
                <AppIconBadge app={item} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="font-display text-sm font-bold text-zinc-950 group-hover:text-[#01875F] transition-colors truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-zinc-500 mt-0.5">{item.category}</div>
                  <p className="text-xs text-zinc-600 line-clamp-2 mt-1.5 leading-relaxed">
                    {item.tagline}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
