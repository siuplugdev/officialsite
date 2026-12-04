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
import { PLAYSTORE_MEDIA_BY_PACKAGE } from '../data/apps';
import { AppImage } from './AppImage';

interface DataDeletionIndexPageProps {
  onSelectAppDeletion: (slug: string) => void;
  onBackHome: () => void;
}

export function DataDeletionIndexPage({
  onSelectAppDeletion,
  onBackHome,
}: DataDeletionIndexPageProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F4FAF7] via-[#FAFAFA] to-[#EFF6F8] min-h-[calc(100vh-4rem)]">
      {/* Ambient Liquid Glass Refraction Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[10%] w-[400px] h-[400px] rounded-full bg-emerald-500/[0.14] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -left-16 w-[380px] h-[380px] rounded-full bg-teal-400/[0.13] blur-3xl"
      />

      <div className="relative bg-white/62 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/85 shadow-[inset_0_-1px_0_rgba(9,9,11,0.05)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition-colors mb-4 sm:mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda {STUDIO_NAME}</span>
          </a>

          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-1.5 sm:mb-2">
            Keamanan & Kendali Data Pengguna
          </p>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight text-balance leading-tight">
            Penghapusan Data & Akun per Aplikasi
          </h1>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] text-zinc-600 leading-relaxed max-w-2xl">
            Pilih aplikasi {STUDIO_NAME} di bawah ini untuk melihat panduan penghapusan data mandiri serta formulir permohonan penghapusan data akun Anda.
          </p>
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 lg:py-12">
        {/* Mobile & Tablet Compact Liquid Glass Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 lg:hidden">
          {APP_DATA_DELETION_GUIDES.map((guide) => {
            const media = PLAYSTORE_MEDIA_BY_PACKAGE[guide.packageId];

            return (
              <a
                key={guide.slug}
                href={`/delete-data/${guide.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectAppDeletion(guide.slug);
                }}
                className="group relative rounded-2xl bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-14px_rgba(9,9,11,0.16)] p-4 flex flex-col items-center justify-between text-center gap-2.5 active:scale-[0.98] hover:bg-white/80 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl overflow-hidden border border-white bg-white shadow-xs shrink-0">
                  <AppImage
                    src={media?.iconUrl || ''}
                    alt={`Ikon resmi ${guide.appTitle}`}
                    title={guide.appTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display text-xs sm:text-sm font-bold text-zinc-950 leading-snug line-clamp-2">
                    {guide.appTitle}
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#01875F]">
                    <span>Hapus Data</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Desktop Liquid Glass Row Cards */}
        <div className="hidden lg:block space-y-4">
          {APP_DATA_DELETION_GUIDES.map((guide) => {
            const media = PLAYSTORE_MEDIA_BY_PACKAGE[guide.packageId];

            return (
              <article
                key={guide.slug}
                className="relative bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_16px_38px_-18px_rgba(9,9,11,0.14)] rounded-2xl p-6 flex items-center justify-between gap-6 hover:bg-white/75 transition-all"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                />
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-white bg-white shadow-xs shrink-0">
                    <AppImage
                      src={media?.iconUrl || ''}
                      alt={`Ikon resmi ${guide.appTitle}`}
                      title={guide.appTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-bold text-zinc-950 leading-snug">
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
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 mt-1">
                      <span className="font-mono text-zinc-700">{guide.packageId}</span>
                      <span aria-hidden="true">·</span>
                      <span>{guide.processingTime}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={`/delete-data/${guide.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectAppDeletion(guide.slug);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.42),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all whitespace-nowrap"
                  >
                    <span>Buka Halaman</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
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
    setFormError(null);
    setComposedRequest(null);
    setDraftCopied(false);
  }, [guide.slug]);

  const media = PLAYSTORE_MEDIA_BY_PACKAGE[guide.packageId];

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
    <article className="relative overflow-hidden bg-gradient-to-br from-[#F4FAF7] via-[#FAFAFA] to-[#EFF6F8] min-h-[calc(100vh-4rem)]">
      {/* Ambient Liquid Glass Refraction Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[10%] w-[400px] h-[400px] rounded-full bg-emerald-500/[0.13] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[50%] -left-20 w-[380px] h-[380px] rounded-full bg-teal-400/[0.12] blur-3xl"
      />

      {/* Standalone Per-App Data Deletion Header */}
      <div className="relative bg-white/62 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/85 shadow-[inset_0_-1px_0_rgba(9,9,11,0.05)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-11">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-zinc-600 mb-4 sm:mb-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Beranda {STUDIO_NAME}</span>
            </a>
            <span aria-hidden="true" className="text-zinc-300">
              /
            </span>
            <a
              href={`/apps/${guide.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenAppPage(guide.slug);
              }}
              className="hover:text-[#01875F] transition-colors truncate max-w-[140px] sm:max-w-none"
            >
              {guide.appTitle}
            </a>
            <span aria-hidden="true" className="text-zinc-300">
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
              Privasi
            </a>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-white bg-white shrink-0 shadow-xs">
                <AppImage
                  src={media?.iconUrl || ''}
                  alt={`Ikon resmi ${guide.appTitle}`}
                  title={guide.appTitle}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-semibold text-[#01875F] mb-0.5 sm:mb-1">
                  Penghapusan Data & Akun Pengguna
                </p>
                <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold text-zinc-950 tracking-tight leading-tight">
                  {guide.appTitle}
                </h1>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-zinc-500 mt-1">
                  <span className="font-mono text-zinc-700 truncate max-w-[180px] sm:max-w-none">
                    {guide.packageId}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Diperbarui {guide.lastUpdated}</span>
                </div>
              </div>
            </div>

            <a
              href={guide.playStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.42),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Buka di Google Play</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 lg:py-12 space-y-5 sm:space-y-7 lg:space-y-8">
        {/* Overview + English Summary Liquid Glass Card */}
        <div className="relative rounded-2xl bg-white/62 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_18px_42px_-20px_rgba(9,9,11,0.14)] p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />
          <p className="text-sm sm:text-[15px] text-zinc-700 leading-relaxed">{guide.overview}</p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4 border-t border-white/75 text-xs">
            <div className="rounded-xl bg-white/50 border border-white/80 p-3 sm:p-3.5">
              <dt className="text-zinc-500">Pengembang Pengelola Data</dt>
              <dd className="font-semibold text-zinc-950 mt-0.5 break-all sm:break-normal">
                {STUDIO_NAME} ({STUDIO_CONTACT_EMAIL})
              </dd>
            </div>
            <div className="rounded-xl bg-white/50 border border-white/80 p-3 sm:p-3.5">
              <dt className="text-zinc-500">Estimasi Waktu Pemrosesan</dt>
              <dd className="font-semibold text-zinc-950 mt-0.5">{guide.processingTime}</dd>
            </div>
          </dl>

          <div className="pt-4 border-t border-white/75">
            <p className="text-xs font-semibold text-zinc-500 mb-1">
              English Summary
            </p>
            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
              {guide.englishSummary}
            </p>
          </div>
        </div>

        {/* Self-Service Steps */}
        <section className="relative rounded-2xl bg-white/62 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_18px_42px_-20px_rgba(9,9,11,0.14)] p-4 sm:p-6 lg:p-8">
          <h2 className="font-display text-lg sm:text-xl font-bold text-zinc-950 mb-3.5 sm:mb-4">
            Langkah Penghapusan Data Mandiri
          </h2>
          <ol className="space-y-3">
            {guide.selfServiceSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 text-sm sm:text-[15px] text-zinc-700 leading-relaxed"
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
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="relative rounded-2xl bg-white/58 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_16px_38px_-18px_rgba(9,9,11,0.14)] p-4 sm:p-6 lg:p-7 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#01875F]">
              <Trash2 className="w-4 h-4" />
              <span>Data yang Dihapus</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 leading-relaxed">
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

          <div className="relative rounded-2xl bg-white/58 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_16px_38px_-18px_rgba(9,9,11,0.14)] p-4 sm:p-6 lg:p-7 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-700">
              <ShieldAlert className="w-4 h-4 text-zinc-500" />
              <span>Catatan Retensi / Penyimpanan Lokal</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 leading-relaxed">
              {guide.retainedDataItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-zinc-400 font-bold mt-0.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Dedicated Per-App Liquid Glass Deletion Request Form */}
        <section className="relative rounded-2xl bg-white/58 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_24px_60px_-24px_rgba(9,9,11,0.16)] p-4 sm:p-6 lg:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />
          <div className="mb-5 sm:mb-6">
            <p className="text-xs font-semibold text-[#01875F] mb-1">
              Formulir Permohonan
            </p>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-zinc-950 tracking-tight">
              Ajukan Permintaan Hapus Data untuk {guide.appTitle}
            </h2>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-zinc-600 leading-relaxed">
              Isi identitas akun yang ingin dihapus di bawah ini untuk menyiapkan permohonan resmi ke{' '}
              <span className="font-semibold text-zinc-900">{STUDIO_CONTACT_EMAIL}</span>.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="deletionName"
                  className="block text-xs font-semibold text-zinc-700 mb-1.5"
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
                  className="w-full rounded-xl border border-zinc-900/10 bg-white/60 backdrop-blur-xl backdrop-saturate-150 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_-2px_rgba(9,9,11,0.05)] hover:bg-white/75 focus:bg-white/90 focus:border-[#01875F]/50 focus:outline-none focus:ring-4 focus:ring-[#01875F]/12 transition-all"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="deletionAccount"
                  className="block text-xs font-semibold text-zinc-700 mb-1.5"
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
                  className="w-full rounded-xl border border-zinc-900/10 bg-white/60 backdrop-blur-xl backdrop-saturate-150 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_-2px_rgba(9,9,11,0.05)] hover:bg-white/75 focus:bg-white/90 focus:border-[#01875F]/50 focus:outline-none focus:ring-4 focus:ring-[#01875F]/12 transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="deletionNotes"
                className="block text-xs font-semibold text-zinc-700 mb-1.5"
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
                className="w-full rounded-xl border border-zinc-900/10 bg-white/60 backdrop-blur-xl backdrop-saturate-150 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_-2px_rgba(9,9,11,0.05)] hover:bg-white/75 focus:bg-white/90 focus:border-[#01875F]/50 focus:outline-none focus:ring-4 focus:ring-[#01875F]/12 transition-all"
              />
            </div>

            {formError && (
              <div className="rounded-xl px-4 py-3 text-sm border bg-red-50/85 backdrop-blur-md border-red-200/80 text-red-800">
                {formError}
              </div>
            )}

            {composedRequest && (
              <div className="rounded-xl px-4 py-3.5 text-sm border bg-[#E6F4EF]/80 backdrop-blur-md border-[#01875F]/25 text-[#016E4D] space-y-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>
                    Permohonan penghapusan data untuk <span className="font-semibold">{guide.appTitle}</span> telah disiapkan ke <span className="font-semibold">{STUDIO_CONTACT_EMAIL}</span>. Gunakan tombol di bawah jika aplikasi email belum terbuka otomatis.
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 pl-6">
                  <a
                    href={composedRequest.mailtoHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#01875F] rounded-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-[#016E4D] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Buka Aplikasi Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-zinc-700 bg-white/75 backdrop-blur-md border border-zinc-200/90 rounded-lg hover:bg-white transition-colors cursor-pointer"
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
              <span className="text-xs text-zinc-500">
                Diverifikasi & diproses langsung oleh {STUDIO_NAME}
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_10px_24px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all cursor-pointer whitespace-nowrap"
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
