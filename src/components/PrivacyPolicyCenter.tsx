import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import {
  APP_PRIVACY_POLICIES,
  STUDIO_CONTACT_EMAIL,
  STUDIO_NAME,
  type AppPrivacyPolicy,
} from '../data/privacyPolicies';
import { OFFICIAL_SITE_URL, PLAYSTORE_MEDIA_BY_PACKAGE } from '../data/apps';
import { AppImage } from './AppImage';

interface PrivacyPolicyCenterProps {
  activeSlug: string;
  onSelectPolicy: (slug: string) => void;
  onBackHome: () => void;
  onOpenContactForPrivacy: (appTitle: string) => void;
}

export function PrivacyPolicyCenter({
  activeSlug,
  onSelectPolicy,
  onBackHome,
  onOpenContactForPrivacy,
}: PrivacyPolicyCenterProps) {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const policy: AppPrivacyPolicy =
    APP_PRIVACY_POLICIES.find((item) => item.slug === activeSlug) || APP_PRIVACY_POLICIES[0];

  const media = PLAYSTORE_MEDIA_BY_PACKAGE[policy.packageId];
  const shareableUrl = `${OFFICIAL_SITE_URL}/privacy/${policy.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableUrl);
      setCopiedSlug(policy.slug);
      window.setTimeout(() => {
        setCopiedSlug((prev) => (prev === policy.slug ? null : prev));
      }, 2400);
    } catch {
      const input = document.createElement('input');
      input.value = shareableUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedSlug(policy.slug);
      window.setTimeout(() => {
        setCopiedSlug((prev) => (prev === policy.slug ? null : prev));
      }, 2400);
    }
  };

  return (
    <section className="bg-[#FAFAFA] min-h-[calc(100vh-4rem)]">
      {/* Editorial Header Band */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-gray-950 transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda {STUDIO_NAME}</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#01875F] mb-2">
                Dokumen Resmi & Kepatuhan Google Play
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight text-balance">
                Kebijakan Privasi Aplikasi {STUDIO_NAME}
              </h1>
              <p className="mt-3 text-[15px] text-gray-600 leading-relaxed">
                Pilih salah satu dari {APP_PRIVACY_POLICIES.length} aplikasi resmi kami untuk membaca rincian pengelolaan data, izin perangkat, hak penghapusan data, serta menyalin tautan langsung untuk Google Play Console.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 print:hidden">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedSlug === policy.slug ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Tautan Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Tautan Kebijakan</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak / PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Layout: App Selector + Legal Document */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* App Selector Sidebar */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24 print:hidden">
            <div className="bg-white border border-gray-200 rounded-2xl p-3">
              <div className="px-3 pt-2 pb-2.5 text-xs font-semibold text-gray-500 border-b border-gray-100">
                Pilih Aplikasi ({APP_PRIVACY_POLICIES.length})
              </div>
              <nav aria-label="Daftar Kebijakan Privasi Aplikasi" className="mt-2 space-y-1">
                {APP_PRIVACY_POLICIES.map((item) => {
                  const itemMedia = PLAYSTORE_MEDIA_BY_PACKAGE[item.packageId];
                  const isActive = item.slug === policy.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => onSelectPolicy(item.slug)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full text-left flex items-center gap-3 p-3 rounded-xl transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#E6F4EF] text-gray-950'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl overflow-hidden border border-gray-200 bg-white shrink-0">
                        <AppImage
                          src={itemMedia?.iconUrl || ''}
                          alt={`Ikon ${item.appTitle}`}
                          title={item.appTitle}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`font-display text-sm font-bold truncate ${
                            isActive ? 'text-[#016E4D]' : 'text-gray-950'
                          }`}
                        >
                          {item.appTitle}
                        </div>
                        <div className="font-mono text-[11px] text-gray-500 truncate mt-0.5">
                          {item.packageId}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-950">
                <ShieldCheck className="w-4 h-4 text-[#01875F]" />
                <span>Permintaan Penghapusan Data</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Pengguna dapat meminta penghapusan akun atau data terkait aplikasi kapan saja sesuai kebijakan Data Safety Google Play.
              </p>
              <button
                type="button"
                onClick={() => onOpenContactForPrivacy(policy.appTitle)}
                className="text-xs font-semibold text-[#01875F] hover:text-[#016E4D] hover:underline cursor-pointer"
              >
                Ajukan via Formulir Kontak →
              </button>
            </div>
          </aside>

          {/* Active Policy Document */}
          <article className="lg:col-span-8 bg-white border border-gray-200 rounded-2xl overflow-hidden">
            {/* Document Meta Header */}
            <div className="p-6 sm:p-8 lg:p-10 border-b border-gray-200 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border border-gray-200 bg-white shrink-0 shadow-xs">
                    <AppImage
                      src={media?.iconUrl || ''}
                      alt={`Ikon resmi ${policy.appTitle}`}
                      title={policy.appTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl font-extrabold text-gray-950 leading-tight">
                      {policy.appTitle}
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 mt-1.5">
                      <span className="font-mono text-gray-700">{policy.packageId}</span>
                      <span aria-hidden="true">·</span>
                      <span>{policy.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Diperbarui {policy.lastUpdated}</span>
                    </div>
                  </div>
                </div>

                <a
                  href={policy.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] shrink-0 whitespace-nowrap"
                >
                  <span>Halaman Google Play</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Direct URL Box for Google Play Console */}
              <div className="bg-[#FAFAFA] border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-gray-500 mb-1">
                    URL Kebijakan Privasi (Siap tempel ke Google Play Console)
                  </div>
                  <div className="font-mono text-xs text-gray-800 break-all">{shareableUrl}</div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shrink-0 cursor-pointer print:hidden"
                >
                  {copiedSlug === policy.slug ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#01875F]" />
                      <span className="text-[#01875F]">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin URL</span>
                    </>
                  )}
                </button>
              </div>

              {/* Key Facts & English Summary for Play Reviewers */}
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
                <div>
                  <dt className="text-gray-500">Pengembang Resmi</dt>
                  <dd className="font-semibold text-gray-950 mt-0.5">{STUDIO_NAME}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Model Penyimpanan</dt>
                  <dd className="font-semibold text-gray-950 mt-0.5">{policy.dataModelSummary}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Berlaku Efektif</dt>
                  <dd className="font-semibold text-gray-950 mt-0.5">{policy.effectiveDate}</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs font-semibold text-gray-500 mb-1">
                  English Summary (for Google Play Review)
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">{policy.englishSummary}</p>
              </div>
            </div>

            {/* Device Permissions Summary Table */}
            <div className="p-6 sm:p-8 lg:px-10 border-b border-gray-200 bg-[#FAFAFA]/60">
              <h3 className="font-display text-base font-bold text-gray-950 mb-4">
                Ringkasan Izin Perangkat (App Permissions)
              </h3>
              <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl bg-white">
                {policy.permissions.map((perm) => (
                  <div
                    key={perm.name}
                    className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 text-sm"
                  >
                    <div className="sm:col-span-4 font-semibold text-gray-950">{perm.name}</div>
                    <div className="sm:col-span-8 text-gray-600 leading-relaxed">
                      {perm.purpose}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Legal Sections */}
            <div className="p-6 sm:p-8 lg:p-10 space-y-8">
              {policy.sections.map((section) => (
                <div key={section.heading} className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-gray-950 tracking-tight">
                    {section.heading}
                  </h3>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-[15px] text-gray-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="list-disc pl-5 space-y-2 text-[15px] text-gray-700 leading-relaxed">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* Official Developer Contact Footer inside Document */}
              <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-gray-500">Kontak Resmi Privasi & Penghapusan Data</div>
                  <a
                    href={`mailto:${STUDIO_CONTACT_EMAIL}?subject=${encodeURIComponent(
                      `Pertanyaan Privasi - ${policy.appTitle}`
                    )}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-950 hover:text-[#01875F] transition-colors mt-1"
                  >
                    <Mail className="w-4 h-4 text-[#01875F]" />
                    <span>{STUDIO_CONTACT_EMAIL}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenContactForPrivacy(policy.appTitle)}
                  className="px-4 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap print:hidden"
                >
                  Kirim Permintaan Privasi
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
