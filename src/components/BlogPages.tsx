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
    <section className="bg-[#FAFAFA] min-h-[calc(100vh-4rem)]">
      {/* Editorial Blog Header */}
      <div className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda</span>
          </a>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                Blog & Cerita Siuplug Dev
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight text-balance">
                Bacaan santai soal teknologi, keseharian, dan tips praktis.
              </h1>
              <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed">
                Kumpulan {BLOG_POSTS.length} tulisan ringan mulai dari pengembangan website, aplikasi harian, keuangan komunitas, hingga tips menjaga rumah dan pola hidup keluarga.
              </p>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari artikel atau topik..."
                aria-label="Cari artikel blog Siuplug Dev"
                className="w-full rounded-lg border border-zinc-300 bg-white pl-10 pr-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
              />
            </div>
          </div>

          {/* Tag Filter Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter tag artikel">
            {(['Semua', ...BLOG_TAGS] as const).map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTag(tag)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#01875F] text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/80 hover:text-zinc-950'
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        {filteredPosts.length === 0 ? (
          <div className="bg-white border border-zinc-200 rounded-2xl p-12 text-center space-y-3">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white border border-zinc-200 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_14px_30px_-14px_rgba(9,9,11,0.12)]"
              >
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectPost(post.slug);
                  }}
                  className="flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01875F]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-100 border-b border-zinc-100">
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

                <div className="px-5 py-3.5 bg-[#FAFAFA] border-t border-zinc-100 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {post.tags.slice(0, 2).map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSelectedTag(tag)}
                        className="text-xs font-medium text-zinc-500 hover:text-[#01875F] transition-colors cursor-pointer"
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
        )}

        {/* Responsive Display Ad Unit below Blog Archive */}
        <AdSenseSlot variant="display" slotKey={`blog-index-${selectedTag}`} className="mt-10" />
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
    <article className="bg-[#FAFAFA] min-h-[calc(100vh-4rem)]">
      {/* Article Header */}
      <header className="bg-white border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <nav
            aria-label="Breadcrumb artikel"
            className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-zinc-500 mb-6"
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
            <span className="text-zinc-900 truncate max-w-[260px] sm:max-w-md">{post.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-3 text-xs font-semibold text-[#01875F]">
            {post.tags.map((tag, idx) => (
              <span key={tag} className="inline-flex items-center gap-3">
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

          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight leading-[1.15] text-balance">
            {post.title}
          </h1>

          <p className="mt-4 text-[15px] sm:text-base text-zinc-600 leading-[1.65]">
            {post.excerpt}
          </p>

          <div className="mt-6 pt-5 border-t border-zinc-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500">
            <span className="font-semibold text-zinc-900">Oleh Tim Siuplug Dev</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedIso}>{post.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              <span>{post.readingMinutes} menit baca</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Column */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <figure className="rounded-2xl overflow-hidden border border-zinc-200 bg-white mb-9">
          <div className="aspect-[16/9] max-h-[420px] w-full overflow-hidden bg-zinc-100">
            <AppImage
              src={post.coverImage}
              alt={post.coverAlt}
              title={post.title}
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="px-5 py-3 text-xs text-zinc-500 bg-white border-t border-zinc-100">
            {post.coverAlt}
          </figcaption>
        </figure>

        <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10 space-y-8">
          {/* Intro Paragraphs */}
          <div className="space-y-4">
            {post.intro.map((paragraph, idx) => (
              <p key={idx} className="text-[16px] text-zinc-700 leading-[1.8]">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Subsections + Mid-Article Ad Unit */}
          {post.sections.map((section, sectionIdx) => (
            <div key={section.heading} className="space-y-8">
              <section className="space-y-4 pt-2">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-zinc-950 tracking-tight leading-snug">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-[16px] text-zinc-700 leading-[1.8]">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pl-5 list-disc text-[15px] text-zinc-700 leading-relaxed">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.highlight && (
                  <blockquote className="rounded-xl bg-[#E6F4EF]/60 border border-[#01875F]/20 px-5 py-4 text-sm sm:text-[15px] font-medium text-[#016E4D] leading-relaxed">
                    “{section.highlight}”
                  </blockquote>
                )}
              </section>

              {sectionIdx === 0 && post.sections.length >= 2 && (
                <AdSenseSlot variant="in-article" slotKey={post.slug} className="py-2" />
              )}
            </div>
          ))}

          {/* Closing */}
          <div className="pt-4 border-t border-zinc-100 space-y-4">
            <h2 className="font-display text-lg font-bold text-zinc-950">Penutup</h2>
            <p className="text-[16px] text-zinc-700 leading-[1.8]">{post.closing}</p>
          </div>

          {/* Contextual Related App / Service Callout */}
          <div className="rounded-xl bg-[#FAFAFA] border border-zinc-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#01875F]">
                {post.relatedAppSlug ? 'Aplikasi Terkait Topik Ini' : 'Butuh Website atau Aplikasi?'}
              </p>
              <p className="text-sm text-zinc-700">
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
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{post.relatedAppLabel || 'Lihat Aplikasi'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onContactForProject}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Diskusikan Proyek</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Display Ad Unit below Article Body */}
        <AdSenseSlot variant="display" slotKey={`post-${post.slug}`} className="mt-8" />

        {/* Related Articles */}
        <section className="mt-10 pt-10 border-t border-zinc-200">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-xl font-bold text-zinc-950">
              Artikel Lainnya untuk Dibaca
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPosts.map((item) => (
              <a
                key={item.id}
                href={`/blog/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPost(item.slug);
                }}
                className="group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col hover:border-zinc-300 hover:shadow-sm transition-all"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-100 border-b border-zinc-100">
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
