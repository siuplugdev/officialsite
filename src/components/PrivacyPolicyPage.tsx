import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import {
  APP_PRIVACY_POLICIES,
  STUDIO_CONTACT_EMAIL,
  STUDIO_NAME,
  type AppPrivacyPolicy,
} from '../data/privacyPolicies';
import { PLAYSTORE_MEDIA_BY_PACKAGE } from '../data/apps';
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
            Privasi & Keamanan Data
          </p>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight text-balance leading-tight">
            Kebijakan Privasi Aplikasi {STUDIO_NAME}
          </h1>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] text-zinc-600 leading-relaxed max-w-2xl">
            Pilih aplikasi di bawah ini untuk membaca kebijakan privasi, pengelolaan data, serta ringkasan izin perangkat pada masing-masing aplikasi.
          </p>
          <div className="mt-4">
            <a
              href="/delete-data"
              onClick={(e) => {
                e.preventDefault();
                onOpenDataDeletionIndex();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/60 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] text-xs font-semibold text-[#01875F] hover:bg-white/90 transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]"
            >
              <span>Pusat Halaman Penghapusan Data</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 lg:py-12">
        {/* Mobile & Tablet Compact Liquid Glass Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 lg:hidden">
          {APP_PRIVACY_POLICIES.map((policy) => {
            const media = PLAYSTORE_MEDIA_BY_PACKAGE[policy.packageId];

            return (
              <a
                key={policy.slug}
                href={`/privacy/${policy.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPolicy(policy.slug);
                }}
                className="group relative rounded-2xl bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-14px_rgba(9,9,11,0.16)] p-4 flex flex-col items-center justify-between text-center gap-2.5 active:scale-[0.98] hover:bg-white/80 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl overflow-hidden border border-white bg-white shadow-xs shrink-0">
                  <AppImage
                    src={media?.iconUrl || ''}
                    alt={`Ikon resmi ${policy.appTitle}`}
                    title={policy.appTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display text-xs sm:text-sm font-bold text-zinc-950 leading-snug line-clamp-2">
                    {policy.appTitle}
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#01875F]">
                    <span>Kebijakan</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Desktop Liquid Glass Row Cards */}
        <div className="hidden lg:block space-y-4">
          {APP_PRIVACY_POLICIES.map((policy) => {
            const media = PLAYSTORE_MEDIA_BY_PACKAGE[policy.packageId];

            return (
              <article
                key={policy.slug}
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
                      alt={`Ikon resmi ${policy.appTitle}`}
                      title={policy.appTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-bold text-zinc-950 leading-snug">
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
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 mt-1">
                      <span className="font-mono text-zinc-700">{policy.packageId}</span>
                      <span aria-hidden="true">·</span>
                      <span>Diperbarui {policy.lastUpdated}</span>
                    </div>
                    <p className="text-sm text-zinc-600 mt-2">{policy.dataModelSummary}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={`/privacy/${policy.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPolicy(policy.slug);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.42),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all whitespace-nowrap"
                  >
                    <span>Buka Kebijakan</span>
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
  const media = PLAYSTORE_MEDIA_BY_PACKAGE[policy.packageId];

  return (
    <article className="relative overflow-hidden bg-gradient-to-br from-[#F4FAF7] via-[#FAFAFA] to-[#EFF6F8] min-h-[calc(100vh-4rem)]">
      {/* Ambient Liquid Glass Refraction Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[10%] w-[400px] h-[400px] rounded-full bg-emerald-500/[0.13] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] -left-20 w-[380px] h-[380px] rounded-full bg-teal-400/[0.12] blur-3xl"
      />

      {/* Standalone Single-App Legal Header */}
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
              href={`/apps/${policy.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenAppPage(policy.slug);
              }}
              className="hover:text-[#01875F] transition-colors truncate max-w-[180px] sm:max-w-none"
            >
              {policy.appTitle}
            </a>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-white bg-white shrink-0 shadow-xs">
                <AppImage
                  src={media?.iconUrl || ''}
                  alt={`Ikon resmi ${policy.appTitle}`}
                  title={policy.appTitle}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-semibold text-[#01875F] mb-0.5 sm:mb-1">
                  Kebijakan Privasi Resmi
                </p>
                <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold text-zinc-950 tracking-tight leading-tight">
                  {policy.appTitle}
                </h1>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-zinc-500 mt-1">
                  <span className="font-mono text-zinc-700 truncate max-w-[180px] sm:max-w-none">
                    {policy.packageId}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{policy.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Diperbarui {policy.lastUpdated}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={policy.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.42),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all whitespace-nowrap"
              >
                <span>Buka di Google Play</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Standalone Single-Column Liquid Glass Legal Document */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 lg:py-12">
        <div className="relative rounded-2xl bg-white/64 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_20px_48px_-20px_rgba(9,9,11,0.14)] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />

          {/* Document Summary */}
          <div className="p-4 sm:p-7 lg:p-10 border-b border-white/75 space-y-5 sm:space-y-6">
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs">
              <div className="rounded-xl bg-white/50 border border-white/80 p-3 sm:p-3.5">
                <dt className="text-zinc-500">Pengembang Resmi</dt>
                <dd className="font-semibold text-zinc-950 mt-0.5">{STUDIO_NAME}</dd>
              </div>
              <div className="rounded-xl bg-white/50 border border-white/80 p-3 sm:p-3.5">
                <dt className="text-zinc-500">Model Penyimpanan</dt>
                <dd className="font-semibold text-zinc-950 mt-0.5">{policy.dataModelSummary}</dd>
              </div>
              <div className="rounded-xl bg-white/50 border border-white/80 p-3 sm:p-3.5">
                <dt className="text-zinc-500">Berlaku Efektif</dt>
                <dd className="font-semibold text-zinc-950 mt-0.5">{policy.effectiveDate}</dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-white/70">
              <p className="text-xs font-semibold text-zinc-500 mb-1">
                English Summary
              </p>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                {policy.englishSummary}
              </p>
            </div>
          </div>

          {/* Device Permissions Summary */}
          <div className="p-4 sm:p-7 lg:px-10 border-b border-white/75 bg-white/30 backdrop-blur-md">
            <h2 className="font-display text-sm sm:text-base font-bold text-zinc-950 mb-3 sm:mb-4">
              Ringkasan Izin Perangkat (App Permissions)
            </h2>
            <div className="divide-y divide-white/75 border border-white/85 rounded-xl bg-white/55 backdrop-blur-md">
              {policy.permissions.map((perm) => (
                <div
                  key={perm.name}
                  className="p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs sm:text-sm"
                >
                  <div className="sm:col-span-4 font-semibold text-zinc-950">{perm.name}</div>
                  <div className="sm:col-span-8 text-zinc-600 leading-relaxed">{perm.purpose}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Legal Sections */}
          <div className="p-4 sm:p-7 lg:p-10 space-y-6 sm:space-y-8">
            {policy.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5 sm:space-y-3">
                <h2 className="font-display text-base sm:text-lg font-bold text-zinc-950 tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1.5 sm:space-y-2 text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Data Deletion & Official Contact */}
            <div className="pt-5 sm:pt-6 border-t border-white/75 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#01875F]" />
                  <span>Kontak Resmi Privasi & Penghapusan Data</span>
                </div>
                <a
                  href={`mailto:${STUDIO_CONTACT_EMAIL}?subject=${encodeURIComponent(
                    `Pertanyaan Privasi - ${policy.appTitle}`
                  )}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 hover:text-[#01875F] transition-colors mt-1"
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
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-zinc-700 bg-white/65 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] hover:bg-white/90 transition-all whitespace-nowrap"
              >
                <span>Halaman Penghapusan Data</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
