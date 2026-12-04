import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
} from 'lucide-react';
import {
  INSTAGRAM_PORTFOLIO_URL,
  OFFICIAL_SITE_URL,
  WEB_PORTFOLIO_PROJECTS,
  type WebPortfolioProject,
} from '../data/apps';
import { AppImage } from './AppImage';

interface WebProjectDetailPageProps {
  project: WebPortfolioProject;
  onBackHome: () => void;
  onSelectProject: (slug: string) => void;
  onRequestSimilarProject: (project: WebPortfolioProject) => void;
}

export function WebProjectDetailPage({
  project,
  onBackHome,
  onSelectProject,
  onRequestSimilarProject,
}: WebProjectDetailPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setLinkCopied(false);
  }, [project.id]);

  const activeShot = project.screenshots[activeIndex] || project.screenshots[0];
  const pageUrl = `${OFFICIAL_SITE_URL}/web/${project.slug}`;
  const otherProjects = WEB_PORTFOLIO_PROJECTS.filter((item) => item.id !== project.id);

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
        className="pointer-events-none absolute -top-20 right-[10%] w-[420px] h-[420px] rounded-full bg-emerald-500/[0.14] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[40%] -left-16 w-[380px] h-[380px] rounded-full bg-teal-400/[0.13] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-[14%] w-[360px] h-[360px] rounded-full bg-sky-300/[0.12] blur-3xl"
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
            <span>Kembali ke Portofolio Siuplug Dev</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs text-zinc-500 mb-1.5">
                <span className="font-semibold text-[#01875F]">Portofolio Website</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.statusLabel}</span>
              </div>
              <h1 className="font-display text-xl sm:text-2xl md:text-[1.75rem] lg:text-4xl font-extrabold text-zinc-950 tracking-tight text-balance leading-tight">
                {project.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onRequestSimilarProject(project)}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Pesan Website Serupa</span>
                <ArrowRight className="w-4 h-4" />
              </button>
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

      {/* Main 2-Column Case Study Layout */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 lg:gap-10 items-start">
          {/* Left Column: Full Design Preview Gallery + Project Overview */}
          <div className="md:col-span-7 space-y-5 md:space-y-6 lg:space-y-8">
            <div className="relative rounded-2xl bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_18px_42px_-20px_rgba(9,9,11,0.16)] p-3 sm:p-4 lg:p-5 space-y-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />
              <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/80 bg-white/75">
                <AppImage
                  src={activeShot}
                  alt={`Desain halaman ${activeIndex + 1} untuk ${project.title}`}
                  title={project.title}
                  className="w-full h-full object-contain bg-white"
                />
              </div>

              {project.screenshots.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
                  {project.screenshots.map((shotUrl, idx) => (
                    <button
                      key={shotUrl}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Lihat pratinjau ${idx + 1}`}
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border shrink-0 transition-all cursor-pointer bg-white ${
                        idx === activeIndex
                          ? 'border-[#01875F] ring-2 ring-[#01875F]/25'
                          : 'border-white/80 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <AppImage
                        src={shotUrl}
                        alt={`Thumbnail ${idx + 1} ${project.title}`}
                        title={project.title}
                        className="w-full h-full object-cover object-top"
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
                  Tentang Desain Website Ini
                </h2>
                <p className="text-sm sm:text-[15px] text-zinc-700 leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>
              </div>

              <div className="pt-5 sm:pt-6 border-t border-white/75">
                <h2 className="font-display text-base sm:text-lg font-bold text-zinc-950 mb-3">
                  Poin Utama Rancangan
                </h2>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#01875F] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Archive Summary & Order CTA */}
          <aside className="md:col-span-5 md:sticky md:top-20 lg:top-24">
            <div className="relative rounded-2xl bg-white/58 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_20px_48px_-20px_rgba(9,9,11,0.16)] p-4 sm:p-6 lg:p-7 space-y-5 sm:space-y-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />
              <div>
                <p className="text-xs font-semibold text-[#01875F] mb-1.5">Ringkasan Arsip Proyek</p>
                <p className="text-sm sm:text-[15px] text-zinc-800 leading-relaxed">{project.tagline}</p>
              </div>

              <div className="rounded-xl bg-white/45 backdrop-blur-md border border-white/80 ring-1 ring-zinc-900/[0.04] p-3.5 sm:p-4 text-xs text-zinc-600 leading-relaxed flex items-start gap-3">
                <Globe className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
                <span>
                  Domain asli proyek ini sudah tidak aktif. Seluruh tangkapan layar disimpan sebagai arsip desain Siuplug Dev (<span className="font-medium text-zinc-900">@plugtheair</span>).
                </span>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                <button
                  type="button"
                  onClick={() => onRequestSimilarProject(project)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all cursor-pointer"
                >
                  <span>Pesan Website Gaya Serupa</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={INSTAGRAM_PORTFOLIO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 bg-white/60 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] hover:bg-white/90 transition-all"
                >
                  <span>Lihat Arsip di Instagram</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <dl className="space-y-2 text-xs pt-3 border-t border-white/75">
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Klien / Brand</dt>
                  <dd className="text-zinc-900 font-medium text-right">{project.clientName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Kategori</dt>
                  <dd className="text-zinc-900 font-medium text-right">{project.category}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Cakupan</dt>
                  <dd className="text-zinc-700 text-right">{project.deliverables}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Tautan Halaman</dt>
                  <dd className="font-mono text-zinc-700 truncate">
                    siuplug-dev.web.app/web/{project.slug}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Other Web Portfolio Projects */}
        <section className="mt-10 sm:mt-12 lg:mt-14 pt-8 sm:pt-10 border-t border-zinc-200/80">
          <div className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
            <h2 className="font-display text-lg sm:text-xl font-bold text-zinc-950">
              Arsip Website Lainnya
            </h2>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] cursor-pointer"
            >
              <span>Semua Karya</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile & Tablet Compact Liquid Glass Tiles */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:hidden">
            {otherProjects.map((item) => (
              <a
                key={item.id}
                href={`/web/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProject(item.slug);
                }}
                className="group rounded-2xl bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-14px_rgba(9,9,11,0.16)] p-2.5 sm:p-3 flex flex-col gap-2 active:scale-[0.98] hover:bg-white/80 transition-all"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-100 border border-white/80">
                  <AppImage
                    src={item.screenshots[0]}
                    alt={item.title}
                    title={item.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="font-display text-xs sm:text-[13px] font-semibold text-zinc-900 leading-tight line-clamp-2 text-center px-0.5 pb-0.5">
                  {item.title}
                </span>
              </a>
            ))}
          </div>

          {/* Desktop Liquid Glass Case-Study Cards */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-6">
            {otherProjects.map((item) => (
              <a
                key={item.id}
                href={`/web/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProject(item.slug);
                }}
                className="group relative bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_16px_38px_-18px_rgba(9,9,11,0.14)] rounded-2xl overflow-hidden flex flex-row hover:-translate-y-0.5 hover:bg-white/78 transition-all"
              >
                <div className="w-44 aspect-square bg-white/40 shrink-0 overflow-hidden border-r border-white/70">
                  <AppImage
                    src={item.screenshots[0]}
                    alt={item.title}
                    title={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">
                      {item.category} · Arsip Web
                    </div>
                    <div className="font-display text-base font-bold text-zinc-950 group-hover:text-[#01875F] transition-colors">
                      {item.title}
                    </div>
                    <p className="text-xs text-zinc-600 line-clamp-2 mt-1.5 leading-relaxed">
                      {item.tagline}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#01875F]">
                    <span>Lihat Studi Kasus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
