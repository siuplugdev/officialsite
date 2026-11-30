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
    <article className="bg-[#FAFAFA] min-h-[calc(100vh-4rem)]">
      {/* Page Header Band */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-gray-950 transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Portofolio Siuplug Dev.</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <AppIconBadge app={app} size="lg" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-1.5">
                  <span>{app.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-gray-700">{app.packageId}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">v{app.version}</span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-950 tracking-tight text-balance">
                  {app.title}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={app.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors whitespace-nowrap"
              >
                <span>Unduh di Google Play</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Interactive Screenshot Gallery + Description + Release Notes */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 space-y-3">
              <div
                className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-gray-200 flex items-center justify-center"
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
                      : 'w-full h-full object-contain bg-gray-950/5'
                  }
                />
              </div>

              {gallery.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {gallery.map((shotUrl, idx) => (
                    <button
                      key={shotUrl}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Lihat gambar ${idx + 1}`}
                      className={`h-16 rounded-lg overflow-hidden border shrink-0 transition-all cursor-pointer bg-gray-100 ${
                        idx === activeIndex
                          ? 'border-[#01875F] ring-2 ring-[#01875F]/25'
                          : 'border-gray-200 opacity-75 hover:opacity-100'
                      } ${media.portraitShowcase ? 'w-11' : 'w-24'}`}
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

            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-gray-950 mb-3">
                  Tentang Aplikasi Ini
                </h2>
                <p className="text-[15px] text-gray-700 leading-relaxed whitespace-pre-line">
                  {app.description}
                </p>
              </div>

              {app.releaseNotes && (
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between gap-4 mb-2.5">
                    <h2 className="font-display text-lg font-bold text-gray-950">
                      Yang Baru di Google Play
                    </h2>
                    <span className="text-xs font-mono text-gray-500 tabular-nums">
                      v{app.version}
                    </span>
                  </div>
                  <p className="text-[15px] text-gray-600 leading-relaxed">{app.releaseNotes}</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Sticky App Summary Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#01875F] mb-2">Ringkasan Aplikasi</p>
                <p className="text-[15px] text-gray-800 leading-relaxed">{app.tagline}</p>
              </div>

              <div className="grid grid-cols-3 divide-x divide-gray-200 py-4 border-y border-gray-200 text-center">
                <div className="px-2">
                  <div className="font-display text-lg font-bold text-gray-950 tabular-nums">
                    {app.downloadsLabel}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">Unduhan</div>
                </div>
                <div className="px-2">
                  <div className="font-display text-lg font-bold text-gray-950">Gratis</div>
                  <div className="text-xs text-gray-500 mt-0.5">Google Play</div>
                </div>
                <div className="px-2">
                  <div className="font-display text-lg font-bold text-gray-950 tabular-nums">
                    {app.sizeMb} MB
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">Ukuran</div>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors"
                >
                  <span>Unduh di Google Play</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={`/privacy/${matchedPolicy?.slug || app.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPrivacyPolicy(matchedPolicy?.slug || app.slug);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-[#01875F]" />
                  <span>Kebijakan Privasi Aplikasi</span>
                </a>
                <a
                  href={`/delete-data/${matchedPolicy?.slug || app.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDataDeletion(matchedPolicy?.slug || app.slug);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-gray-500" />
                  <span>Penghapusan Data Aplikasi</span>
                </a>
                <button
                  type="button"
                  onClick={() => onSendFeedbackForApp(app.title)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Kirim Masukan atau Saran</span>
                </button>
              </div>

              <dl className="space-y-2.5 text-xs pt-2 border-t border-gray-200">
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-500">Pengembang</dt>
                  <dd className="text-gray-800 font-medium">Siuplug Dev.</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-500">Package ID</dt>
                  <dd className="font-mono text-gray-800 truncate">{app.packageId}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-500">Tautan Halaman</dt>
                  <dd className="font-mono text-gray-700 truncate">siuplug-dev.web.app/apps/{app.slug}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-500">Rating Konten</dt>
                  <dd className="text-gray-800 font-medium">Rating 3+</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Other Apps Strip for Seamless Page-to-Page Browsing */}
        <section className="mt-14 pt-10 border-t border-gray-200">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-xl font-bold text-gray-950">
              Aplikasi Lainnya dari Siuplug Dev.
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherApps.map((item) => (
              <a
                key={item.id}
                href={`/apps/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectApp(item.slug);
                }}
                className="group bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3.5 hover:border-gray-300 hover:shadow-xs transition-all"
              >
                <AppIconBadge app={item} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="font-display text-sm font-bold text-gray-950 group-hover:text-[#01875F] transition-colors truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{item.category}</div>
                  <p className="text-xs text-gray-600 line-clamp-2 mt-1.5 leading-relaxed">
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
