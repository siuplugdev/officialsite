import { useEffect, useState } from 'react';
import { ExternalLink, MessageSquare, ShieldCheck, X } from 'lucide-react';
import { getPlayStoreMedia, type AppListing } from '../data/apps';
import { getPrivacyPolicyByPackageId } from '../data/privacyPolicies';
import { AppImage } from './AppImage';
import { AppIconBadge } from './AppPreviewMedia';

interface AppDetailModalProps {
  app: AppListing;
  onClose: () => void;
  onSendFeedbackForApp: (appTitle: string) => void;
  onOpenPrivacyPolicy?: (slug: string) => void;
}

export function AppDetailModal({
  app,
  onClose,
  onSendFeedbackForApp,
  onOpenPrivacyPolicy,
}: AppDetailModalProps) {
  const matchedPolicy = getPrivacyPolicyByPackageId(app.packageId);
  const media = getPlayStoreMedia(app.packageId, app.bannerUrl);
  const gallery = media.screenshots.length > 0 ? media.screenshots : [app.bannerUrl];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [app.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const activeShot = gallery[activeIndex] || app.bannerUrl;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <AppIconBadge app={app} size="md" />
            <div className="min-w-0">
              <h2
                id="app-detail-title"
                className="font-display text-lg font-bold text-gray-950 truncate"
              >
                {app.title}
              </h2>
              <p className="text-xs text-gray-500 truncate">
                {app.category} · Siuplug Dev.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail aplikasi"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-500 hover:text-gray-950 hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Column Case Study Body */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            {/* Main Interactive Play Store Screenshot Viewer */}
            <div className="space-y-3">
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

            <div>
              <h3 className="font-display text-base font-bold text-gray-950 mb-2.5">
                Tentang Aplikasi Ini
              </h3>
              <p className="text-[15px] text-gray-700 leading-relaxed whitespace-pre-line">
                {app.description}
              </p>
            </div>

            {app.releaseNotes && (
              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <h3 className="font-display text-base font-bold text-gray-950">
                    Yang Baru di Google Play
                  </h3>
                  <span className="text-xs font-mono text-gray-500 tabular-nums">
                    v{app.version}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{app.releaseNotes}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#FAFAFA] border border-gray-200 rounded-xl p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-2">
                  <span>Google Play Store</span>
                  <span aria-hidden="true">·</span>
                  <span>{app.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">v{app.version}</span>
                </div>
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
                <button
                  type="button"
                  onClick={() => onSendFeedbackForApp(app.title)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Kirim Masukan atau Saran</span>
                </button>
                {onOpenPrivacyPolicy && (
                  <button
                    type="button"
                    onClick={() => onOpenPrivacyPolicy(matchedPolicy?.slug || app.slug)}
                    className="w-full flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#01875F]" />
                    <span>Kebijakan Privasi Aplikasi</span>
                  </button>
                )}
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
                  <dt className="text-gray-500">Rating Konten</dt>
                  <dd className="text-gray-800 font-medium">Rating 3+</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
