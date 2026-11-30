import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  APP_DATA_DELETION_GUIDES,
  type AppDataDeletionGuide,
} from '../data/dataDeletion';
import { STUDIO_CONTACT_EMAIL, STUDIO_NAME } from '../data/privacyPolicies';
import { OFFICIAL_SITE_URL, PLAYSTORE_MEDIA_BY_PACKAGE } from '../data/apps';
import { AppImage } from './AppImage';

interface DataDeletionIndexPageProps {
  onSelectAppDeletion: (slug: string) => void;
  onBackHome: () => void;
}

export function DataDeletionIndexPage({
  onSelectAppDeletion,
  onBackHome,
}: DataDeletionIndexPageProps) {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const handleCopyUrl = async (slug: string) => {
    const url = `${OFFICIAL_SITE_URL}/delete-data/${slug}`;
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
            Keamanan Data Google Play & Kendali Pengguna
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight text-balance">
            Penghapusan Data & Akun per Aplikasi
          </h1>
          <p className="mt-3 text-[15px] text-gray-600 leading-relaxed max-w-2xl">
            Setiap aplikasi {STUDIO_NAME} memiliki halaman panduan serta formulir permintaan penghapusan data tersendiri dengan tautan permanen untuk kepatuhan Data Safety Google Play Console.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 space-y-4">
        {APP_DATA_DELETION_GUIDES.map((guide) => {
          const media = PLAYSTORE_MEDIA_BY_PACKAGE[guide.packageId];
          const url = `${OFFICIAL_SITE_URL}/delete-data/${guide.slug}`;
          const isCopied = copiedSlug === guide.slug;

          return (
            <article
              key={guide.slug}
              className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl overflow-hidden border border-gray-200 bg-white shrink-0">
                  <AppImage
                    src={media?.iconUrl || ''}
                    alt={`Ikon resmi ${guide.appTitle}`}
                    title={guide.appTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold text-gray-950 leading-snug">
                    <a
                      href={`/delete-data/${guide.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectAppDeletion(guide.slug);
                      }}
                      className="hover:text-[#01875F] transition-colors"
                    >
                      {guide.appTitle}
                    </a>
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 mt-1">
                    <span className="font-mono text-gray-700">{guide.packageId}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.processingTime}</span>
                  </div>
                  <div className="font-mono text-xs text-gray-500 mt-2 break-all">{url}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopyUrl(guide.slug)}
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
                  href={`/delete-data/${guide.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectAppDeletion(guide.slug);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors whitespace-nowrap"
                >
                  <span>Buka Halaman</span>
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

interface DataDeletionPageProps {
  guide: AppDataDeletionGuide;
  onBackHome: () => void;
  onOpenAppPage: (slug: string) => void;
  onOpenPrivacyPage: (slug: string) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DataDeletionPage({
  guide,
  onBackHome,
  onOpenAppPage,
  onOpenPrivacyPage,
}: DataDeletionPageProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [requesterName, setRequesterName] = useState('');
  const [accountIdentifier, setAccountIdentifier] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [composedRequest, setComposedRequest] = useState<{
    mailtoHref: string;
    plainSummary: string;
  } | null>(null);
  const [draftCopied, setDraftCopied] = useState(false);

  useEffect(() => {
    setCopiedUrl(false);
    setFormError(null);
    setComposedRequest(null);
    setDraftCopied(false);
  }, [guide.slug]);

  const media = PLAYSTORE_MEDIA_BY_PACKAGE[guide.packageId];
  const shareableUrl = `${OFFICIAL_SITE_URL}/delete-data/${guide.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = shareableUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2400);
    }
  };

  const handleCopyDraft = async () => {
    if (!composedRequest) return;
    try {
      await navigator.clipboard.writeText(composedRequest.plainSummary);
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 2400);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setDraftCopied(false);

    const cleanName = requesterName.trim().slice(0, 80);
    const cleanAccount = accountIdentifier.trim().slice(0, 160);
    const cleanNotes = notes.trim().slice(0, 1200);

    if (cleanName.length < 2) {
      setFormError('Masukkan nama lengkap atau inisial Anda minimal 2 karakter.');
      return;
    }
    if (cleanAccount.length < 3) {
      setFormError('Masukkan alamat email atau ID akun yang terdaftar pada aplikasi.');
      return;
    }
    if (cleanAccount.includes('@') && !EMAIL_PATTERN.test(cleanAccount.toLowerCase())) {
      setFormError('Format alamat email akun tidak valid.');
      return;
    }

    const subject = `[Permintaan Hapus Data] ${guide.appTitle} (${guide.packageId})`;
    const bodyLines = [
      `Aplikasi: ${guide.appTitle}`,
      `Package ID: ${guide.packageId}`,
      `Nama Pemohon: ${cleanName}`,
      `Email / ID Akun Terdaftar: ${cleanAccount}`,
      '',
      'Detail Permintaan:',
      cleanNotes ||
        `Saya mengajukan penghapusan akun dan/atau seluruh data pribadi yang terkait dengan aplikasi ${guide.appTitle}.`,
    ];
    const bodyText = bodyLines.join('\n');
    const mailtoHref = `mailto:${STUDIO_CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;

    const plainSummary = [
      `Kepada: ${STUDIO_CONTACT_EMAIL}`,
      `Subjek: ${subject}`,
      '',
      bodyText,
    ].join('\n');

    setComposedRequest({ mailtoHref, plainSummary });
    window.location.href = mailtoHref;
  };

  return (
    <article className="bg-[#FAFAFA] min-h-[calc(100vh-4rem)]">
      {/* Standalone Per-App Data Deletion Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-gray-600 mb-6">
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
              href={`/apps/${guide.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenAppPage(guide.slug);
              }}
              className="hover:text-[#01875F] transition-colors"
            >
              {guide.appTitle}
            </a>
            <span aria-hidden="true" className="text-gray-300">
              /
            </span>
            <a
              href={`/privacy/${guide.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenPrivacyPage(guide.slug);
              }}
              className="hover:text-[#01875F] transition-colors"
            >
              Kebijakan Privasi
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-gray-200 bg-white shrink-0 shadow-xs">
                <AppImage
                  src={media?.iconUrl || ''}
                  alt={`Ikon resmi ${guide.appTitle}`}
                  title={guide.appTitle}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#01875F] mb-1">
                  Penghapusan Data & Akun Pengguna
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight leading-tight">
                  {guide.appTitle}
                </h1>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 mt-1.5">
                  <span className="font-mono text-gray-700">{guide.packageId}</span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Diperbarui {guide.lastUpdated}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedUrl ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>URL Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin URL Halaman</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 space-y-8">
        {/* Console URL + English Summary Card */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="bg-[#FAFAFA] border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-gray-500 mb-1">
                Tautan Resmi Penghapusan Data (Google Play Data Safety URL)
              </div>
              <div className="font-mono text-xs text-gray-800 break-all">{shareableUrl}</div>
            </div>
            <a
              href={guide.playStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] shrink-0 whitespace-nowrap"
            >
              <span>Buka di Google Play</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-[15px] text-gray-700 leading-relaxed">{guide.overview}</p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100 text-xs">
            <div>
              <dt className="text-gray-500">Pengembang Pengelola Data</dt>
              <dd className="font-semibold text-gray-950 mt-0.5">
                {STUDIO_NAME} ({STUDIO_CONTACT_EMAIL})
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Estimasi Waktu Pemrosesan</dt>
              <dd className="font-semibold text-gray-950 mt-0.5">{guide.processingTime}</dd>
            </div>
          </dl>

          <div className="pt-4 border-t border-gray-100">
            <p className="text-xs font-semibold text-gray-500 mb-1">
              English Summary (Google Play Data Safety)
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">{guide.englishSummary}</p>
          </div>
        </div>

        {/* Self-Service Steps */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-gray-950 mb-4">
            Langkah Penghapusan Data Mandiri
          </h2>
          <ol className="space-y-3">
            {guide.selfServiceSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 text-[15px] text-gray-700 leading-relaxed"
              >
                <span className="font-mono text-xs font-bold text-[#01875F] mt-1 tabular-nums shrink-0">
                  0{index + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Deleted vs Retained Data Breakdown */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#01875F]">
              <Trash2 className="w-4 h-4" />
              <span>Data yang Dihapus</span>
            </div>
            <ul className="space-y-2.5 text-sm text-gray-700 leading-relaxed">
              {guide.deletedDataItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#01875F] font-bold mt-0.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
              <ShieldAlert className="w-4 h-4 text-gray-500" />
              <span>Catatan Retensi / Penyimpanan Lokal</span>
            </div>
            <ul className="space-y-2.5 text-sm text-gray-700 leading-relaxed">
              {guide.retainedDataItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-gray-400 font-bold mt-0.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Dedicated Per-App Deletion Request Form */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-medium text-[#01875F] mb-1.5">
              Formulir Resmi Pengembang
            </p>
            <h2 className="font-display text-2xl font-bold text-gray-950 tracking-tight">
              Ajukan Permintaan Hapus Data untuk {guide.appTitle}
            </h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              Isi identitas akun yang ingin dihapus di bawah ini untuk menyiapkan permohonan resmi ke{' '}
              <span className="font-semibold text-gray-900">{STUDIO_CONTACT_EMAIL}</span>.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="deletionName"
                  className="block text-xs font-semibold text-gray-700 mb-1.5"
                >
                  Nama Pemohon
                </label>
                <input
                  id="deletionName"
                  type="text"
                  value={requesterName}
                  onChange={(e) => setRequesterName(e.target.value)}
                  maxLength={80}
                  placeholder="Nama lengkap Anda"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="deletionAccount"
                  className="block text-xs font-semibold text-gray-700 mb-1.5"
                >
                  Email / ID Akun Terdaftar di Aplikasi
                </label>
                <input
                  id="deletionAccount"
                  type="text"
                  value={accountIdentifier}
                  onChange={(e) => setAccountIdentifier(e.target.value)}
                  maxLength={160}
                  placeholder="contoh@email.com atau ID pengguna"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="deletionNotes"
                className="block text-xs font-semibold text-gray-700 mb-1.5"
              >
                Catatan Tambahan (Opsional)
              </label>
              <textarea
                id="deletionNotes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                maxLength={1200}
                rows={3}
                placeholder={`Contoh: Mohon hapus akun serta data terkait di aplikasi ${guide.appTitle}.`}
                className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
              />
            </div>

            {formError && (
              <div className="rounded-lg px-4 py-3 text-sm border bg-red-50 border-red-200 text-red-800">
                {formError}
              </div>
            )}

            {composedRequest && (
              <div className="rounded-xl px-4 py-3.5 text-sm border bg-[#E6F4EF] border-[#01875F]/25 text-[#016E4D] space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>
                    Permohonan penghapusan data untuk <span className="font-semibold">{guide.appTitle}</span> telah disiapkan ke <span className="font-semibold">{STUDIO_CONTACT_EMAIL}</span>. Gunakan tombol di bawah jika aplikasi email belum terbuka otomatis.
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 pl-6">
                  <a
                    href={composedRequest.mailtoHref}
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
                        <span className="text-[#01875F]">Permohonan Disalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Isi Permohonan</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="text-xs text-gray-500">
                Diverifikasi & diproses langsung oleh {STUDIO_NAME}
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>Kirim Permintaan Hapus Data</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </article>
  );
}
