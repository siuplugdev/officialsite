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
            <span>Kembali ke Portofolio Siuplug Dev</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-2">
                <span className="font-semibold text-[#01875F]">Portofolio Website</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.statusLabel}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-950 tracking-tight text-balance">
                {project.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onRequestSimilarProject(project)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Pesan Website Serupa</span>
                <ArrowRight className="w-4 h-4" />
              </button>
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

      {/* Main 2-Column Case Study Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Full Design Preview Gallery + Project Overview */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="aspect-square w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
                <AppImage
                  src={activeShot}
                  alt={`Desain halaman ${activeIndex + 1} untuk ${project.title}`}
                  title={project.title}
                  className="w-full h-full object-contain bg-white"
                />
              </div>

              {project.screenshots.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {project.screenshots.map((shotUrl, idx) => (
                    <button
                      key={shotUrl}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Lihat pratinjau ${idx + 1}`}
                      className={`w-20 h-20 rounded-lg overflow-hidden border shrink-0 transition-all cursor-pointer bg-white ${
                        idx === activeIndex
                          ? 'border-[#01875F] ring-2 ring-[#01875F]/25'
                          : 'border-gray-200 opacity-75 hover:opacity-100'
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

            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-gray-950 mb-3">
                  Tentang Desain Website Ini
                </h2>
                <p className="text-[15px] text-gray-700 leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <h2 className="font-display text-lg font-bold text-gray-950 mb-3">
                  Poin Utama Rancangan
                </h2>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed"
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
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#01875F] mb-2">Ringkasan Arsip Proyek</p>
                <p className="text-[15px] text-gray-800 leading-relaxed">{project.tagline}</p>
              </div>

              <div className="rounded-xl bg-[#FAFAFA] border border-gray-200 p-4 text-xs text-gray-600 leading-relaxed flex items-start gap-3">
                <Globe className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" />
                <span>
                  Domain asli proyek ini sudah tidak aktif. Seluruh tangkapan layar diabadikan sebagai arsip desain resmi Siuplug Dev (<span className="font-medium text-gray-900">@plugtheair</span>).
                </span>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => onRequestSimilarProject(project)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors cursor-pointer"
                >
                  <span>Pesan Website dengan Gaya Serupa</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={INSTAGRAM_PORTFOLIO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span>Lihat Arsip di Instagram (@plugtheair)</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <dl className="space-y-2.5 text-xs pt-2 border-t border-gray-200">
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-500">Klien / Brand</dt>
                  <dd className="text-gray-900 font-medium text-right">{project.clientName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-500">Kategori</dt>
                  <dd className="text-gray-900 font-medium text-right">{project.category}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-500">Cakupan</dt>
                  <dd className="text-gray-700 text-right">{project.deliverables}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-500">Tautan Halaman</dt>
                  <dd className="font-mono text-gray-700 truncate">
                    siuplug-dev.web.app/web/{project.slug}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Other Web Portfolio Projects */}
        <section className="mt-14 pt-10 border-t border-gray-200">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-xl font-bold text-gray-950">
              Arsip Portofolio Website Lainnya
            </h2>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] cursor-pointer"
            >
              <span>Kembali ke Semua Karya</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProjects.map((item) => (
              <a
                key={item.id}
                href={`/web/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProject(item.slug);
                }}
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col sm:flex-row hover:border-gray-300 hover:shadow-sm transition-all"
              >
                <div className="sm:w-44 aspect-square bg-gray-100 shrink-0 overflow-hidden border-b sm:border-b-0 sm:border-r border-gray-100">
                  <AppImage
                    src={item.screenshots[0]}
                    alt={item.title}
                    title={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">
                      {item.category} · Arsip Web
                    </div>
                    <div className="font-display text-base font-bold text-gray-950 group-hover:text-[#01875F] transition-colors">
                      {item.title}
                    </div>
                    <p className="text-xs text-gray-600 line-clamp-2 mt-1.5 leading-relaxed">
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
