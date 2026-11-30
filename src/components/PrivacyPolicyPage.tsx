import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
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

interface PrivacyIndexPageProps {
  onSelectPolicy: (slug: string) => void;
  onOpenDataDeletionIndex: () => void;
  onBackHome: () => void;
}

export function PrivacyIndexPage({
  onSelectPolicy,
  onOpenDataDeletionIndex,
  onBackHome,
}: PrivacyIndexPageProps) {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const handleCopyUrl = async (slug: string) => {
    const url = `${OFFICIAL_SITE_URL}/privacy/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      window.setTimeout(() => {
        setCopiedSlug((prev) => (prev === slug ? null : prev));
      }, 2400);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedSlug(slug);
      window.setTimeout(() => {
        setCopiedSlug((prev) => (prev === slug ? null : prev));
      }, 2400);
    }
  };

  return (
    <section className="bg-[#FAFAFA] min-h-[calc(100vh-4rem)]">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-gray-950 transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda {STUDIO_NAME}</span>
          </a>

          <p className="text-xs font-medium text-[#01875F] mb-2">
            Dokumen Resmi & Kepatuhan Google Play
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight text-balance">
            Kebijakan Privasi Aplikasi {STUDIO_NAME}
          </h1>
          <p className="mt-3 text-[15px] text-gray-600 leading-relaxed max-w-2xl">
            Setiap aplikasi memiliki halaman Kebijakan Privasi terpisah dengan tautan permanennya sendiri untuk keperluan transparansi pengguna dan verifikasi Google Play Console.
          </p>
          <div className="mt-4">
            <a
              href="/delete-data"
              onClick={(e) => {
                e.preventDefault();
                onOpenDataDeletionIndex();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] hover:underline"
            >
              <span>Lihat Pusat Halaman Penghapusan Data per Aplikasi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 space-y-4">
        {APP_PRIVACY_POLICIES.map((policy) => {
          const media = PLAYSTORE_MEDIA_BY_PACKAGE[policy.packageId];
          const url = `${OFFICIAL_SITE_URL}/privacy/${policy.slug}`;
          const isCopied = copiedSlug === policy.slug;

          return (
            <article
              key={policy.slug}
              className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl overflow-hidden border border-gray-200 bg-white shrink-0">
                  <AppImage
                    src={media?.iconUrl || ''}
                    alt={`Ikon resmi ${policy.appTitle}`}
                    title={policy.appTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold text-gray-950 leading-snug">
                    <a
                      href={`/privacy/${policy.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectPolicy(policy.slug);
                      }}
                      className="hover:text-[#01875F] transition-colors"
                    >
                      {policy.appTitle}
                    </a>
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 mt-1">
                    <span className="font-mono text-gray-700">{policy.packageId}</span>
                    <span aria-hidden="true">·</span>
                    <span>Diperbarui {policy.lastUpdated}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{policy.dataModelSummary}</p>
                  <div className="font-mono text-xs text-gray-500 mt-2 break-all">{url}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopyUrl(policy.slug)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isCopied ? (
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
                <a
                  href={`/privacy/${policy.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectPolicy(policy.slug);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors whitespace-nowrap"
                >
                  <span>Buka Kebijakan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

interface PrivacyPolicyPageProps {
  policy: AppPrivacyPolicy;
  onBackHome: () => void;
  onOpenAppPage: (slug: string) => void;
  onOpenDataDeletion: (slug: string) => void;
}

export function PrivacyPolicyPage({
  policy,
  onBackHome,
  onOpenAppPage,
  onOpenDataDeletion,
}: PrivacyPolicyPageProps) {
  const [copied, setCopied] = useState(false);

  const media = PLAYSTORE_MEDIA_BY_PACKAGE[policy.packageId];
  const shareableUrl = `${OFFICIAL_SITE_URL}/privacy/${policy.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = shareableUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <article className="bg-[#FAFAFA] min-h-[calc(100vh-4rem)]">
      {/* Standalone Single-App Legal Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-600 mb-6 print:hidden">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="inline-flex items-center gap-1.5 hover:text-gray-950 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Beranda {STUDIO_NAME}</span>
            </a>
            <span aria-hidden="true" className="text-gray-300">
              /
            </span>
            <a
              href={`/apps/${policy.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenAppPage(policy.slug);
              }}
              className="hover:text-[#01875F] transition-colors"
            >
              Halaman Aplikasi {policy.appTitle}
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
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
                <p className="text-xs font-medium text-[#01875F] mb-1">
                  Kebijakan Privasi Resmi
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight leading-tight">
                  {policy.appTitle}
                </h1>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 mt-1.5">
                  <span className="font-mono text-gray-700">{policy.packageId}</span>
                  <span aria-hidden="true">·</span>
                  <span>{policy.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Diperbarui {policy.lastUpdated}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 print:hidden">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>URL Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin URL</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Cetak / PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Standalone Single-Column Legal Document */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          {/* Document Summary & Play Console URL */}
          <div className="p-6 sm:p-8 lg:p-10 border-b border-gray-200 space-y-6">
            <div className="bg-[#FAFAFA] border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-gray-500 mb-1">
                  Tautan Resmi Kebijakan Privasi (Google Play Console)
                </div>
                <div className="font-mono text-xs text-gray-800 break-all">{shareableUrl}</div>
              </div>
              <a
                href={policy.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] shrink-0 whitespace-nowrap"
              >
                <span>Buka di Google Play</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 text-xs">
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

          {/* Device Permissions Summary */}
          <div className="p-6 sm:p-8 lg:px-10 border-b border-gray-200 bg-[#FAFAFA]/60">
            <h2 className="font-display text-base font-bold text-gray-950 mb-4">
              Ringkasan Izin Perangkat (App Permissions)
            </h2>
            <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl bg-white">
              {policy.permissions.map((perm) => (
                <div
                  key={perm.name}
                  className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 text-sm"
                >
                  <div className="sm:col-span-4 font-semibold text-gray-950">{perm.name}</div>
                  <div className="sm:col-span-8 text-gray-600 leading-relaxed">{perm.purpose}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Legal Sections */}
          <div className="p-6 sm:p-8 lg:p-10 space-y-8">
            {policy.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-lg font-bold text-gray-950 tracking-tight">
                  {section.heading}
                </h2>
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
              </section>
            ))}

            {/* Data Deletion & Official Contact */}
            <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#01875F]" />
                  <span>Kontak Resmi Privasi & Penghapusan Data</span>
                </div>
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
              <a
                href={`/delete-data/${policy.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenDataDeletion(policy.slug);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap print:hidden"
              >
                <span>Buka Halaman Penghapusan Data</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
