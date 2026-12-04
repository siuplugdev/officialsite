import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Search,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BLOG_TAGS,
  getRelatedBlogPosts,
  type BlogPost,
  type BlogTag,
} from '../data/blogPosts';
import { AppImage } from './AppImage';
import { AdSenseSlot } from './AdSenseSlot';

interface BlogIndexPageProps {
  initialTag?: 'Semua' | BlogTag;
  onSelectPost: (slug: string) => void;
  onBackHome: () => void;
}

export function BlogIndexPage({
  initialTag = 'Semua',
  onSelectPost,
  onBackHome,
}: BlogIndexPageProps) {
  const [selectedTag, setSelectedTag] = useState<'Semua' | BlogTag>(initialTag);
  const [searchQuery, setSearchQuery] = useState('');

  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: BLOG_POSTS.length };
    for (const tag of BLOG_TAGS) {
      counts[tag] = BLOG_POSTS.filter((p) => p.tags.includes(tag)).length;
    }
    return counts;
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchTag = selectedTag === 'Semua' || post.tags.includes(selectedTag);
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.keywords.some((k) => k.toLowerCase().includes(q));
      return matchTag && matchQuery;
    });
  }, [selectedTag, searchQuery]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F4FAF7] via-[#FAFAFA] to-[#EFF6F8] min-h-[calc(100vh-4rem)]">
      {/* Ambient Liquid Glass Refraction Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-[8%] w-[420px] h-[420px] rounded-full bg-emerald-500/[0.14] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[35%] right-[6%] w-[400px] h-[400px] rounded-full bg-teal-400/[0.14] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[20%] w-[360px] h-[360px] rounded-full bg-sky-300/[0.12] blur-3xl"
      />

      {/* Editorial Blog Header */}
      <div className="relative bg-white/62 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/85 shadow-[inset_0_-1px_0_rgba(9,9,11,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition-colors mb-4 sm:mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda</span>
          </a>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-1.5 sm:mb-2">
                Blog & Cerita Siuplug Dev
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight text-balance leading-tight">
                Bacaan santai soal teknologi, keseharian, dan tips praktis.
              </h1>
              <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] text-zinc-600 leading-relaxed hidden sm:block">
                Kumpulan {BLOG_POSTS.length} tulisan ringan mulai dari pengembangan website, aplikasi harian, keuangan komunitas, hingga tips menjaga rumah dan pola hidup keluarga.
              </p>
            </div>

            <div className="relative w-full md:w-64 lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari artikel atau topik..."
                aria-label="Cari artikel blog Siuplug Dev"
                className="w-full rounded-xl border border-zinc-900/10 bg-white/65 backdrop-blur-xl backdrop-saturate-150 pl-10 pr-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_-2px_rgba(9,9,11,0.05)] focus:bg-white/90 focus:border-[#01875F]/50 focus:outline-none focus:ring-4 focus:ring-[#01875F]/12 transition-all"
              />
            </div>
          </div>

          {/* Tag Filter Bar */}
          <div
            className="mt-5 sm:mt-7 flex lg:flex-wrap items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0"
            role="tablist"
            aria-label="Filter tag artikel"
          >
            {(['Semua', ...BLOG_TAGS] as const).map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTag(tag)}
                  className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#01875F] text-white shadow-[0_6px_16px_-6px_rgba(1,135,95,0.5),inset_0_1px_0_rgba(255,255,255,0.25)]'
                      : 'bg-white/60 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] text-zinc-700 hover:bg-white/85 hover:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]'
                  }`}
                >
                  <span>{tag}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? 'text-white/85' : 'text-zinc-500'
                    }`}
                  >
                    ({tagCounts[tag]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Article Grid */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 lg:py-12">
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl bg-white/60 backdrop-blur-2xl border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)] p-8 sm:p-12 text-center space-y-3">
            <p className="text-sm font-semibold text-zinc-950">
              Belum ada artikel yang cocok dengan kata kunci atau tag tersebut.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTag('Semua');
                setSearchQuery('');
              }}
              className="text-sm font-semibold text-[#01875F] hover:underline cursor-pointer"
            >
              Tampilkan Semua {BLOG_POSTS.length} Artikel
            </button>
          </div>
        ) : (
          <>
            {/* Mobile & Tablet Compact Liquid Glass Tile Grid (Thumbnail + Title Only) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 lg:hidden">
              {filteredPosts.map((post) => (
                <a
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectPost(post.slug);
                  }}
                  className="group rounded-2xl bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-14px_rgba(9,9,11,0.16)] p-2 sm:p-2.5 flex flex-col gap-2 active:scale-[0.98] hover:bg-white/80 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01875F]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-100 border border-white/80">
                    <AppImage
                      src={post.coverImage}
                      alt={post.coverAlt}
                      title={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h2 className="font-display text-xs sm:text-[13px] font-semibold text-zinc-900 leading-snug line-clamp-2 px-0.5 pb-0.5">
                    {post.title}
                  </h2>
                </a>
              ))}
            </div>

            {/* Desktop Full Editorial Liquid Glass Card Grid */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group relative bg-white/54 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_18px_40px_-18px_rgba(9,9,11,0.14)] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/74 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_22px_48px_-18px_rgba(1,135,95,0.16)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent z-10"
                  />
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPost(post.slug);
                    }}
                    className="flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01875F]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-white/40 border-b border-white/70">
                      <AppImage
                        src={post.coverImage}
                        alt={post.coverAlt}
                        title={post.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 mb-2.5">
                        <span className="text-[#01875F] font-semibold">{post.tags[0]}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={post.publishedIso}>{post.publishedAt}</time>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{post.readingMinutes} mnt baca</span>
                      </div>

                      <h2 className="font-display text-[17px] font-bold text-zinc-950 group-hover:text-[#01875F] transition-colors leading-[1.35] mb-2">
                        {post.title}
                      </h2>

                      <p className="text-sm text-zinc-600 leading-[1.6] flex-1 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </a>

                  <div className="px-5 py-3.5 bg-white/35 backdrop-blur-md border-t border-white/70 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {post.tags.slice(0, 2).map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setSelectedTag(tag)}
                          className="text-xs font-medium text-zinc-600 hover:text-[#01875F] transition-colors cursor-pointer"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectPost(post.slug);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] whitespace-nowrap"
                    >
                      <span>Baca</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {/* Responsive Display Ad Unit below Blog Archive */}
        <AdSenseSlot variant="display" slotKey={`blog-index-${selectedTag}`} className="mt-8 sm:mt-10" />
      </div>
    </section>
  );
}

interface BlogPostDetailPageProps {
  post: BlogPost;
  onBackHome: () => void;
  onOpenBlogIndex: (tag?: BlogTag) => void;
  onSelectPost: (slug: string) => void;
  onOpenAppPage: (slug: string) => void;
  onContactForProject: () => void;
}

export function BlogPostDetailPage({
  post,
  onBackHome,
  onOpenBlogIndex,
  onSelectPost,
  onOpenAppPage,
  onContactForProject,
}: BlogPostDetailPageProps) {
  const relatedPosts = useMemo(() => getRelatedBlogPosts(post, 3), [post]);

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

      {/* Article Header */}
      <header className="relative bg-white/62 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/85 shadow-[inset_0_-1px_0_rgba(9,9,11,0.05)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-11">
          <nav
            aria-label="Breadcrumb artikel"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500 mb-4 sm:mb-5"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="hover:text-zinc-950 transition-colors"
            >
              Beranda
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onOpenBlogIndex();
              }}
              className="hover:text-[#01875F] transition-colors"
            >
              Blog
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-900 truncate max-w-[200px] sm:max-w-md">{post.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-2.5 text-xs font-semibold text-[#01875F]">
            {post.tags.map((tag, idx) => (
              <span key={tag} className="inline-flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenBlogIndex(tag)}
                  className="hover:underline transition-colors cursor-pointer"
                >
                  #{tag}
                </button>
                {idx < post.tags.length - 1 && (
                  <span aria-hidden="true" className="text-zinc-300">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <h1 className="font-display text-xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight leading-[1.18] text-balance">
            {post.title}
          </h1>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-zinc-600 leading-[1.6]">
            {post.excerpt}
          </p>

          <div className="mt-4 sm:mt-6 pt-4 border-t border-white/75 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5 text-xs text-zinc-500">
            <span className="font-semibold text-zinc-900">Tim Siuplug Dev</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedIso}>{post.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              <span>{post.readingMinutes} mnt baca</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Column */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <figure className="relative rounded-2xl overflow-hidden bg-white/58 backdrop-blur-2xl border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_18px_42px_-20px_rgba(9,9,11,0.16)] mb-5 sm:mb-7 lg:mb-9 p-1.5 sm:p-2">
          <div className="rounded-xl overflow-hidden bg-zinc-100">
            <div className="aspect-[16/9] max-h-[420px] w-full overflow-hidden">
              <AppImage
                src={post.coverImage}
                alt={post.coverAlt}
                title={post.title}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-4 sm:px-5 py-2.5 sm:py-3 text-[11px] sm:text-xs text-zinc-500 bg-white/75 backdrop-blur-md border-t border-white/70">
              {post.coverAlt}
            </figcaption>
          </div>
        </figure>

        <div className="relative rounded-2xl bg-white/68 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_20px_48px_-20px_rgba(9,9,11,0.14)] p-4 sm:p-7 lg:p-10 space-y-6 sm:space-y-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />

          {/* Intro Paragraphs */}
          <div className="space-y-4">
            {post.intro.map((paragraph, idx) => (
              <p key={idx} className="text-[15px] sm:text-[16px] text-zinc-700 leading-[1.75] sm:leading-[1.8]">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Subsections + Mid-Article Ad Unit */}
          {post.sections.map((section, sectionIdx) => (
            <div key={section.heading} className="space-y-6 sm:space-y-8">
              <section className="space-y-3.5 sm:space-y-4 pt-1">
                <h2 className="font-display text-lg sm:text-2xl font-bold text-zinc-950 tracking-tight leading-snug">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-[15px] sm:text-[16px] text-zinc-700 leading-[1.75] sm:leading-[1.8]">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 pl-5 list-disc text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.highlight && (
                  <blockquote className="rounded-xl bg-[#E6F4EF]/75 backdrop-blur-md border border-[#01875F]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] px-4 sm:px-5 py-3.5 sm:py-4 text-sm sm:text-[15px] font-medium text-[#016E4D] leading-relaxed">
                    “{section.highlight}”
                  </blockquote>
                )}
              </section>

              {sectionIdx === 0 && post.sections.length >= 2 && (
                <AdSenseSlot variant="in-article" slotKey={post.slug} className="py-1 sm:py-2" />
              )}
            </div>
          ))}

          {/* Closing */}
          <div className="pt-4 border-t border-white/75 space-y-3">
            <h2 className="font-display text-base sm:text-lg font-bold text-zinc-950">Penutup</h2>
            <p className="text-[15px] sm:text-[16px] text-zinc-700 leading-[1.75] sm:leading-[1.8]">
              {post.closing}
            </p>
          </div>

          {/* Contextual Related App / Service Callout */}
          <div className="rounded-xl bg-white/55 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#01875F]">
                {post.relatedAppSlug ? 'Aplikasi Terkait Topik Ini' : 'Butuh Website atau Aplikasi?'}
              </p>
              <p className="text-xs sm:text-sm text-zinc-700">
                {post.relatedAppSlug
                  ? 'Ingin mencoba langsung alat praktis yang dibahas di tulisan ini?'
                  : 'Diskusikan kebutuhan website bisnis, sistem web, atau aplikasi Android bersama Siuplug Dev.'}
              </p>
            </div>
            {post.relatedAppSlug ? (
              <a
                href={`/apps/${post.relatedAppSlug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenAppPage(post.relatedAppSlug!);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all whitespace-nowrap shrink-0"
              >
                <span>{post.relatedAppLabel || 'Lihat Aplikasi'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onContactForProject}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Diskusikan Proyek</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Display Ad Unit below Article Body */}
        <AdSenseSlot variant="display" slotKey={`post-${post.slug}`} className="mt-6 sm:mt-8" />

        {/* Related Articles */}
        <section className="mt-8 sm:mt-10 pt-8 sm:pt-10 border-t border-zinc-200/80">
          <div className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
            <h2 className="font-display text-lg sm:text-xl font-bold text-zinc-950">
              Artikel Lainnya
            </h2>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onOpenBlogIndex();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D]"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Semua Artikel</span>
            </a>
          </div>

          {/* Mobile & Tablet Compact Liquid Glass Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 lg:hidden">
            {relatedPosts.map((item) => (
              <a
                key={item.id}
                href={`/blog/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPost(item.slug);
                }}
                className="group rounded-2xl bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-14px_rgba(9,9,11,0.16)] p-2 sm:p-2.5 flex flex-col gap-2 active:scale-[0.98] hover:bg-white/80 transition-all"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-100 border border-white/80">
                  <AppImage
                    src={item.coverImage}
                    alt={item.coverAlt}
                    title={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-xs sm:text-[13px] font-semibold text-zinc-900 leading-snug line-clamp-2 px-0.5 pb-0.5">
                  {item.title}
                </h3>
              </a>
            ))}
          </div>

          {/* Desktop Liquid Glass Related Cards */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-5">
            {relatedPosts.map((item) => (
              <a
                key={item.id}
                href={`/blog/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPost(item.slug);
                }}
                className="group relative bg-white/56 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_16px_36px_-18px_rgba(9,9,11,0.14)] rounded-2xl overflow-hidden flex flex-col hover:-translate-y-0.5 hover:bg-white/78 transition-all"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-white/40 border-b border-white/70">
                  <AppImage
                    src={item.coverImage}
                    alt={item.coverAlt}
                    title={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="text-[11px] font-semibold text-[#01875F] mb-1.5">
                    {item.tags[0]} · {item.readingMinutes} mnt
                  </div>
                  <h3 className="font-display text-sm font-bold text-zinc-950 group-hover:text-[#01875F] transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
