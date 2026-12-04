import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Search,
} from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TopBar, type NavSectionId } from './components/TopBar';
import { AppImage } from './components/AppImage';
import { AppDetailPage } from './components/AppDetailPage';
import { AppIconBadge, AppPreviewMedia } from './components/AppPreviewMedia';
import { PrivacyIndexPage, PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { DataDeletionIndexPage, DataDeletionPage } from './components/DataDeletionPage';
import { BlogIndexPage, BlogPostDetailPage } from './components/BlogPages';
import { WebProjectDetailPage } from './components/WebProjectDetailPage';
import { GlassSelect } from './components/GlassSelect';
import {
  DEVELOPER_SERVICES,
  DEV_LOGO_PATH,
  EDITORIAL_HERO_PATH,
  INQUIRY_TOPICS,
  INSTAGRAM_PORTFOLIO_URL,
  OFFICIAL_APPS,
  OFFICIAL_SITE_URL,
  PLAY_STORE_DEVELOPER_URL,
  STUDIO_CONTACT_EMAIL,
  WEB_PORTFOLIO_PROJECTS,
  validateInquiryForm,
  type AppCategory,
  type AppListing,
  type DeveloperService,
  type InquiryFormValues,
  type InquiryTopic,
  type WebPortfolioProject,
} from './data/apps';
import {
  BLOG_POSTS,
  BLOG_TAGS,
  getBlogPostBySlug,
  type BlogTag,
} from './data/blogPosts';
import {
  APP_PRIVACY_POLICIES,
  getPrivacyPolicyBySlug,
} from './data/privacyPolicies';
import {
  APP_DATA_DELETION_GUIDES,
  getDataDeletionGuideBySlug,
} from './data/dataDeletion';

const ENGINEERING_PRINCIPLES = [
  {
    index: '01.',
    title: 'Mulai dari Kebutuhan Aslinya',
    detail:
      'Daripada menumpuk banyak menu yang jarang disentuh, lebih baik fokus ke fitur yang memang langsung kepakai sehari-hari.',
  },
  {
    index: '02.',
    title: 'Enak Dilihat & Gampang Dipahami',
    detail:
      'Tulisannya jelas dibaca, tombolnya nggak bikin bingung, dan tampilannya tetap rapi baik dibuka di HP maupun laptop.',
  },
  {
    index: '03.',
    title: 'Dibuat Rapi Biar Awet Dipakai',
    detail:
      'Memakai alat pengembangan web dan Android yang umum dan stabil, jadi gampang dirapikan lagi kalau suatu saat perlu penyesuaian.',
  },
  {
    index: '04.',
    title: 'Ngobrol Langsung Tanpa Perantara',
    detail:
      'Dari awal cerita kebutuhan sampai dicoba dan dirilis, Anda langsung tukar pikiran dengan orang yang ngerjainnya.',
  },
] as const;

type RouteState =
  | { mode: 'public' }
  | { mode: 'blog-index' }
  | { mode: 'blog-post'; slug: string }
  | { mode: 'privacy-index' }
  | { mode: 'privacy-app'; slug: string }
  | { mode: 'delete-index' }
  | { mode: 'delete-app'; slug: string }
  | { mode: 'app'; slug: string }
  | { mode: 'web'; slug: string };

function getAppBySlug(slug: string | null | undefined): AppListing {
  if (slug) {
    const normalized = slug.trim().toLowerCase();
    const found = OFFICIAL_APPS.find((a) => a.slug.toLowerCase() === normalized);
    if (found) return found;
  }
  return OFFICIAL_APPS[0];
}

function getWebProjectBySlug(slug: string | null | undefined): WebPortfolioProject {
  if (slug) {
    const normalized = slug.trim().toLowerCase();
    const found = WEB_PORTFOLIO_PROJECTS.find((p) => p.slug.toLowerCase() === normalized);
    if (found) return found;
  }
  return WEB_PORTFOLIO_PROJECTS[0];
}

function parseRoute(pathname: string, hashValue: string): RouteState {
  const cleanPath = pathname.replace(/\/+$/, '').replace(/^\/+/, '');
  if (cleanPath === 'privacy' || cleanPath === 'privasi') {
    return { mode: 'privacy-index' };
  }
  if (cleanPath.startsWith('privacy/')) {
    const slug = cleanPath.slice('privacy/'.length);
    return { mode: 'privacy-app', slug: getPrivacyPolicyBySlug(slug).slug };
  }
  if (cleanPath === 'delete-data' || cleanPath === 'hapus-data') {
    return { mode: 'delete-index' };
  }
  if (cleanPath.startsWith('delete-data/')) {
    const slug = cleanPath.slice('delete-data/'.length);
    return { mode: 'delete-app', slug: getDataDeletionGuideBySlug(slug).slug };
  }
  if (cleanPath.startsWith('hapus-data/')) {
    const slug = cleanPath.slice('hapus-data/'.length);
    return { mode: 'delete-app', slug: getDataDeletionGuideBySlug(slug).slug };
  }
  if (cleanPath === 'apps' || cleanPath === 'app') {
    return { mode: 'app', slug: OFFICIAL_APPS[0].slug };
  }
  if (cleanPath.startsWith('apps/')) {
    return { mode: 'app', slug: getAppBySlug(cleanPath.slice('apps/'.length)).slug };
  }
  if (cleanPath.startsWith('app/')) {
    return { mode: 'app', slug: getAppBySlug(cleanPath.slice('app/'.length)).slug };
  }
  if (cleanPath === 'blog' || cleanPath === 'artikel') {
    return { mode: 'blog-index' };
  }
  if (cleanPath.startsWith('blog/')) {
    return { mode: 'blog-post', slug: getBlogPostBySlug(cleanPath.slice('blog/'.length)).slug };
  }
  if (cleanPath === 'web') {
    return { mode: 'web', slug: WEB_PORTFOLIO_PROJECTS[0].slug };
  }
  if (cleanPath.startsWith('web/')) {
    return { mode: 'web', slug: getWebProjectBySlug(cleanPath.slice('web/'.length)).slug };
  }

  const normalizedHash = hashValue.replace(/^#/, '').trim();
  if (normalizedHash === 'privacy' || normalizedHash === 'privasi') {
    return { mode: 'privacy-index' };
  }
  if (normalizedHash.startsWith('privacy/')) {
    const slug = normalizedHash.slice('privacy/'.length);
    return { mode: 'privacy-app', slug: getPrivacyPolicyBySlug(slug).slug };
  }
  if (normalizedHash === 'delete-data' || normalizedHash === 'hapus-data') {
    return { mode: 'delete-index' };
  }
  if (normalizedHash.startsWith('delete-data/')) {
    const slug = normalizedHash.slice('delete-data/'.length);
    return { mode: 'delete-app', slug: getDataDeletionGuideBySlug(slug).slug };
  }
  if (normalizedHash.startsWith('hapus-data/')) {
    const slug = normalizedHash.slice('hapus-data/'.length);
    return { mode: 'delete-app', slug: getDataDeletionGuideBySlug(slug).slug };
  }
  if (normalizedHash === 'apps' || normalizedHash === 'app') {
    return { mode: 'app', slug: OFFICIAL_APPS[0].slug };
  }
  if (normalizedHash.startsWith('apps/')) {
    return { mode: 'app', slug: getAppBySlug(normalizedHash.slice('apps/'.length)).slug };
  }
  if (normalizedHash.startsWith('app/')) {
    return { mode: 'app', slug: getAppBySlug(normalizedHash.slice('app/'.length)).slug };
  }
  if (normalizedHash === 'blog-all' || normalizedHash === 'artikel') {
    return { mode: 'blog-index' };
  }
  if (normalizedHash.startsWith('blog/')) {
    return { mode: 'blog-post', slug: getBlogPostBySlug(normalizedHash.slice('blog/'.length)).slug };
  }
  if (normalizedHash === 'web') {
    return { mode: 'web', slug: WEB_PORTFOLIO_PROJECTS[0].slug };
  }
  if (normalizedHash.startsWith('web/')) {
    return { mode: 'web', slug: getWebProjectBySlug(normalizedHash.slice('web/'.length)).slug };
  }

  return { mode: 'public' };
}

function buildMailtoHref(values: InquiryFormValues): string {
  const subjectParts: string[] = [values.topic];
  if (values.appName) subjectParts.push(values.appName);
  const subject = `[Siuplug Dev] ${subjectParts.join(' — ')}`;
  const body = [
    `Nama: ${values.senderName}`,
    `Email: ${values.senderEmail}`,
    `Topik: ${values.topic}`,
    `Proyek / Aplikasi: ${values.appName || 'Proyek Baru / Umum'}`,
    '',
    'Pesan:',
    values.message,
  ].join('\n');

  return `mailto:${STUDIO_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function StudioWebsiteContent() {
  const initialRoute: RouteState =
    typeof window !== 'undefined'
      ? parseRoute(window.location.pathname, window.location.hash)
      : { mode: 'public' };

  const [viewMode, setViewMode] = useState<
    | 'public'
    | 'app'
    | 'web'
    | 'blog-index'
    | 'blog-post'
    | 'privacy-index'
    | 'privacy-app'
    | 'delete-index'
    | 'delete-app'
  >(initialRoute.mode);
  const [activePrivacySlug, setActivePrivacySlug] = useState<string>(
    initialRoute.mode === 'privacy-app' ? initialRoute.slug : APP_PRIVACY_POLICIES[0].slug
  );
  const [activeDeletionSlug, setActiveDeletionSlug] = useState<string>(
    initialRoute.mode === 'delete-app' ? initialRoute.slug : APP_DATA_DELETION_GUIDES[0].slug
  );
  const [activeAppSlug, setActiveAppSlug] = useState<string>(
    initialRoute.mode === 'app' ? initialRoute.slug : OFFICIAL_APPS[0].slug
  );
  const [activeWebSlug, setActiveWebSlug] = useState<string>(
    initialRoute.mode === 'web' ? initialRoute.slug : WEB_PORTFOLIO_PROJECTS[0].slug
  );
  const [activeBlogSlug, setActiveBlogSlug] = useState<string>(
    initialRoute.mode === 'blog-post' ? initialRoute.slug : BLOG_POSTS[0].slug
  );
  const [blogFilterTag, setBlogFilterTag] = useState<'Semua' | BlogTag>('Semua');
  const [homeBlogTag, setHomeBlogTag] = useState<'Semua' | BlogTag>('Semua');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | AppCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);

  // Sync document title, canonical URL, meta description, OpenGraph, and BlogPosting JSON-LD per active page
  useEffect(() => {
    let pageTitle = 'Siuplug Dev — Developer Website & Aplikasi Android';
    let pageDescription =
      'Portofolio resmi Siuplug Dev: jasa pembuatan website modern, sistem web kustom, dan 5 aplikasi Android aktif di Google Play Store.';
    let canonicalPath = '/';
    let ogType = 'website';

    if (viewMode === 'app') {
      const app = getAppBySlug(activeAppSlug);
      pageTitle = `${app.title} — Siuplug Dev`;
      pageDescription = app.tagline;
      canonicalPath = `/apps/${app.slug}`;
    } else if (viewMode === 'web') {
      const webProject = getWebProjectBySlug(activeWebSlug);
      pageTitle = `${webProject.title} — Siuplug Dev`;
      pageDescription = webProject.tagline;
      canonicalPath = `/web/${webProject.slug}`;
    } else if (viewMode === 'blog-index') {
      pageTitle = 'Blog & Artikel Teknologi, Bisnis & Keseharian — Siuplug Dev';
      pageDescription =
        'Kumpulan artikel santai dan informatif seputar pengembangan web, aplikasi Android, keuangan komunitas, kesehatan, dan produktivitas harian.';
      canonicalPath = '/blog';
    } else if (viewMode === 'blog-post') {
      const post = getBlogPostBySlug(activeBlogSlug);
      pageTitle = post.seoTitle;
      pageDescription = post.metaDescription;
      canonicalPath = `/blog/${post.slug}`;
      ogType = 'article';
    } else if (viewMode === 'privacy-index') {
      pageTitle = 'Kebijakan Privasi Aplikasi — Siuplug Dev';
      pageDescription =
        'Daftar lengkap Kebijakan Privasi resmi untuk seluruh aplikasi Android Siuplug Dev di Google Play Store.';
      canonicalPath = '/privacy';
    } else if (viewMode === 'privacy-app') {
      const policy = getPrivacyPolicyBySlug(activePrivacySlug);
      pageTitle = `Kebijakan Privasi ${policy.appTitle} — Siuplug Dev`;
      pageDescription = `${policy.appTitle} — ${policy.dataModelSummary}`;
      canonicalPath = `/privacy/${policy.slug}`;
    } else if (viewMode === 'delete-index') {
      pageTitle = 'Penghapusan Data Aplikasi — Siuplug Dev';
      pageDescription =
        'Panduan dan formulir permintaan penghapusan data pengguna per aplikasi untuk produk Siuplug Dev.';
      canonicalPath = '/delete-data';
    } else if (viewMode === 'delete-app') {
      const guide = getDataDeletionGuideBySlug(activeDeletionSlug);
      pageTitle = `Penghapusan Data ${guide.appTitle} — Siuplug Dev`;
      pageDescription = guide.overview;
      canonicalPath = `/delete-data/${guide.slug}`;
    }

    document.title = pageTitle;
    const canonicalUrl = `${OFFICIAL_SITE_URL}${canonicalPath}`;

    const robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (robotsMeta) {
      robotsMeta.content = 'index, follow';
    }

    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.href = canonicalUrl;

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (metaDesc) metaDesc.content = pageDescription;

    const ogTypeEl = document.querySelector<HTMLMetaElement>('meta[property="og:type"]');
    if (ogTypeEl) ogTypeEl.content = ogType;

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = pageTitle;

    const ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = pageDescription;

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = canonicalUrl;

    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.content = pageTitle;

    const twitterDesc = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.content = pageDescription;

    // Manage dynamic BlogPosting JSON-LD for individual blog pages
    const existingLd = document.getElementById('dynamic-blog-jsonld');
    if (viewMode === 'blog-post') {
      const post = getBlogPostBySlug(activeBlogSlug);
      const ldPayload = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription,
        datePublished: post.publishedIso,
        dateModified: post.publishedIso,
        inLanguage: 'id',
        keywords: [...post.tags, ...post.keywords].join(', '),
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        author: {
          '@type': 'Organization',
          name: 'Siuplug Dev',
          url: OFFICIAL_SITE_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Siuplug Dev',
          url: OFFICIAL_SITE_URL,
        },
      };
      if (existingLd) {
        existingLd.textContent = JSON.stringify(ldPayload);
      } else {
        const script = document.createElement('script');
        script.id = 'dynamic-blog-jsonld';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(ldPayload);
        document.head.appendChild(script);
      }
    } else if (existingLd) {
      existingLd.remove();
    }
  }, [viewMode, activeAppSlug, activeWebSlug, activeBlogSlug, activePrivacySlug, activeDeletionSlug]);

  // Sync URL routes (/apps/<slug>, /web/<slug>, /blog, /blog/<slug>, /privacy/<slug>, /delete-data/<slug>, and hash equivalents)
  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseRoute(window.location.pathname, window.location.hash);
      if (parsed.mode === 'privacy-index') {
        setViewMode('privacy-index');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (parsed.mode === 'privacy-app') {
        setViewMode('privacy-app');
        setActivePrivacySlug(parsed.slug);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (parsed.mode === 'delete-index') {
        setViewMode('delete-index');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (parsed.mode === 'delete-app') {
        setViewMode('delete-app');
        setActiveDeletionSlug(parsed.slug);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (parsed.mode === 'blog-index') {
        setViewMode('blog-index');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (parsed.mode === 'blog-post') {
        setViewMode('blog-post');
        setActiveBlogSlug(parsed.slug);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (parsed.mode === 'app') {
        setViewMode('app');
        setActiveAppSlug(parsed.slug);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (parsed.mode === 'web') {
        setViewMode('web');
        setActiveWebSlug(parsed.slug);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setViewMode('public');
      }
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  // Static contact form composer (opens mailto + provides copy fallback)
  const [inquiryForm, setInquiryForm] = useState<InquiryFormValues>({
    senderName: '',
    senderEmail: '',
    topic: 'Pembuatan Website',
    appName: '',
    message: '',
  });
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [composedMail, setComposedMail] = useState<{
    mailtoHref: string;
    plainSummary: string;
  } | null>(null);
  const [draftCopied, setDraftCopied] = useState(false);

  const activeCategories = useMemo(() => {
    const present = Array.from(new Set(OFFICIAL_APPS.map((a) => a.category)));
    return ['Semua', ...present] as Array<'Semua' | AppCategory>;
  }, []);

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OFFICIAL_APPS.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.packageId.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const showSpotlight =
    selectedCategory === 'Semua' && !searchQuery.trim() && filteredApps.length >= 2;
  const flagshipApp = showSpotlight ? filteredApps[0] : null;
  const gridApps = showSpotlight ? filteredApps.slice(1) : filteredApps;

  const activeApp = useMemo(() => getAppBySlug(activeAppSlug), [activeAppSlug]);
  const activeWebProject = useMemo(() => getWebProjectBySlug(activeWebSlug), [activeWebSlug]);
  const activeBlogPost = useMemo(() => getBlogPostBySlug(activeBlogSlug), [activeBlogSlug]);
  const activePolicy = useMemo(() => getPrivacyPolicyBySlug(activePrivacySlug), [activePrivacySlug]);
  const activeDeletionGuide = useMemo(
    () => getDataDeletionGuideBySlug(activeDeletionSlug),
    [activeDeletionSlug]
  );

  const homeBlogPosts = useMemo(() => {
    const list =
      homeBlogTag === 'Semua'
        ? BLOG_POSTS
        : BLOG_POSTS.filter((post) => post.tags.includes(homeBlogTag));
    return list.slice(0, 6);
  }, [homeBlogTag]);

  const openAppPage = useCallback((slug?: string) => {
    const target = getAppBySlug(slug);
    setActiveAppSlug(target.slug);
    setViewMode('app');
    if (typeof window !== 'undefined') {
      const isOfficialHost =
        window.location.hostname === 'siuplug-dev.web.app' ||
        window.location.hostname === 'siuplug-dev.firebaseapp.com';
      if (isOfficialHost) {
        const nextPath = `/apps/${target.slug}`;
        if (window.location.pathname !== nextPath) {
          window.history.pushState(null, '', nextPath);
        }
      } else {
        const nextHash = `#apps/${target.slug}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openWebPage = useCallback((slug?: string) => {
    const target = getWebProjectBySlug(slug);
    setActiveWebSlug(target.slug);
    setViewMode('web');
    if (typeof window !== 'undefined') {
      const isOfficialHost =
        window.location.hostname === 'siuplug-dev.web.app' ||
        window.location.hostname === 'siuplug-dev.firebaseapp.com';
      if (isOfficialHost) {
        const nextPath = `/web/${target.slug}`;
        if (window.location.pathname !== nextPath) {
          window.history.pushState(null, '', nextPath);
        }
      } else {
        const nextHash = `#web/${target.slug}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openPrivacyPolicy = useCallback((slug?: string) => {
    if (!slug) {
      setViewMode('privacy-index');
      if (typeof window !== 'undefined') {
        const isOfficialHost =
          window.location.hostname === 'siuplug-dev.web.app' ||
          window.location.hostname === 'siuplug-dev.firebaseapp.com';
        if (isOfficialHost) {
          if (window.location.pathname !== '/privacy') {
            window.history.pushState(null, '', '/privacy');
          }
        } else if (window.location.hash !== '#privacy') {
          window.history.pushState(null, '', '#privacy');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = getPrivacyPolicyBySlug(slug);
    setActivePrivacySlug(target.slug);
    setViewMode('privacy-app');
    if (typeof window !== 'undefined') {
      const isOfficialHost =
        window.location.hostname === 'siuplug-dev.web.app' ||
        window.location.hostname === 'siuplug-dev.firebaseapp.com';
      if (isOfficialHost) {
        const nextPath = `/privacy/${target.slug}`;
        if (window.location.pathname !== nextPath) {
          window.history.pushState(null, '', nextPath);
        }
      } else {
        const nextHash = `#privacy/${target.slug}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openDataDeletion = useCallback((slug?: string) => {
    if (!slug) {
      setViewMode('delete-index');
      if (typeof window !== 'undefined') {
        const isOfficialHost =
          window.location.hostname === 'siuplug-dev.web.app' ||
          window.location.hostname === 'siuplug-dev.firebaseapp.com';
        if (isOfficialHost) {
          if (window.location.pathname !== '/delete-data') {
            window.history.pushState(null, '', '/delete-data');
          }
        } else if (window.location.hash !== '#delete-data') {
          window.history.pushState(null, '', '#delete-data');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = getDataDeletionGuideBySlug(slug);
    setActiveDeletionSlug(target.slug);
    setViewMode('delete-app');
    if (typeof window !== 'undefined') {
      const isOfficialHost =
        window.location.hostname === 'siuplug-dev.web.app' ||
        window.location.hostname === 'siuplug-dev.firebaseapp.com';
      if (isOfficialHost) {
        const nextPath = `/delete-data/${target.slug}`;
        if (window.location.pathname !== nextPath) {
          window.history.pushState(null, '', nextPath);
        }
      } else {
        const nextHash = `#delete-data/${target.slug}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openBlogPage = useCallback((slug?: string, filterTag?: BlogTag) => {
    if (!slug) {
      setBlogFilterTag(filterTag || 'Semua');
      setViewMode('blog-index');
      if (typeof window !== 'undefined') {
        const isOfficialHost =
          window.location.hostname === 'siuplug-dev.web.app' ||
          window.location.hostname === 'siuplug-dev.firebaseapp.com';
        if (isOfficialHost) {
          if (window.location.pathname !== '/blog') {
            window.history.pushState(null, '', '/blog');
          }
        } else if (window.location.hash !== '#blog-all') {
          window.history.pushState(null, '', '#blog-all');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = getBlogPostBySlug(slug);
    setActiveBlogSlug(target.slug);
    setViewMode('blog-post');
    if (typeof window !== 'undefined') {
      const isOfficialHost =
        window.location.hostname === 'siuplug-dev.web.app' ||
        window.location.hostname === 'siuplug-dev.firebaseapp.com';
      if (isOfficialHost) {
        const nextPath = `/blog/${target.slug}`;
        if (window.location.pathname !== nextPath) {
          window.history.pushState(null, '', nextPath);
        }
      } else {
        const nextHash = `#blog/${target.slug}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateSection = useCallback(
    (sectionId: NavSectionId) => {
      if (sectionId === 'privasi') {
        openPrivacyPolicy();
        return;
      }
      if (sectionId === 'blog') {
        openBlogPage();
        return;
      }
      setViewMode('public');
      if (typeof window !== 'undefined') {
        const isSubPath =
          window.location.pathname.startsWith('/privacy') ||
          window.location.pathname.startsWith('/privasi') ||
          window.location.pathname.startsWith('/delete-data') ||
          window.location.pathname.startsWith('/hapus-data') ||
          window.location.pathname.startsWith('/blog') ||
          window.location.pathname.startsWith('/artikel') ||
          window.location.pathname.startsWith('/apps') ||
          window.location.pathname.startsWith('/app') ||
          window.location.pathname.startsWith('/web');
        const isSubHash =
          window.location.hash.startsWith('#privacy') ||
          window.location.hash.startsWith('#delete-data') ||
          window.location.hash.startsWith('#hapus-data') ||
          window.location.hash.startsWith('#blog') ||
          window.location.hash.startsWith('#artikel') ||
          window.location.hash.startsWith('#apps') ||
          window.location.hash.startsWith('#app') ||
          window.location.hash.startsWith('#web');

        if (isSubPath) {
          const nextUrl = sectionId === 'beranda' ? '/' : `/#${sectionId}`;
          window.history.pushState(null, '', nextUrl);
        } else if (isSubHash) {
          window.history.pushState(null, '', `#${sectionId}`);
        }
      }
      requestAnimationFrame(() => {
        if (sectionId === 'beranda') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    },
    [openPrivacyPolicy, openBlogPage]
  );

  const handleFeedbackForApp = (appTitle: string) => {
    setInquiryForm((prev) => ({
      ...prev,
      topic: 'Masukan Aplikasi',
      appName: appTitle,
    }));
    navigateSection('kontak');
  };

  const handleRequestService = (service: DeveloperService) => {
    setInquiryForm((prev) => ({
      ...prev,
      topic: service.inquiryTopic,
      appName: '',
      message:
        !prev.message.trim() || prev.message.startsWith('Halo Siuplug Dev, saya tertarik')
          ? `Halo Siuplug Dev, saya tertarik berdiskusi mengenai layanan ${service.title}.`
          : prev.message,
    }));
    navigateSection('kontak');
  };

  const handleRequestSimilarWeb = (project: WebPortfolioProject) => {
    setInquiryForm((prev) => ({
      ...prev,
      topic: project.inquiryTopic,
      appName: '',
      message: `Halo Siuplug Dev, saya tertarik membuat website dengan pendekatan seperti portofolio ${project.clientName}.`,
    }));
    navigateSection('kontak');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT_EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleCopyDraft = async () => {
    if (!composedMail) return;
    try {
      await navigator.clipboard.writeText(composedMail.plainSummary);
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 2400);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryError(null);
    setDraftCopied(false);

    const check = validateInquiryForm(inquiryForm);
    if (!check.valid || !check.sanitized) {
      setInquiryError(check.error || 'Data pesan tidak valid.');
      setComposedMail(null);
      return;
    }

    const mailtoHref = buildMailtoHref(check.sanitized);
    const plainSummary = [
      `Kepada: ${STUDIO_CONTACT_EMAIL}`,
      `Subjek: [Siuplug Dev] ${check.sanitized.topic}${check.sanitized.appName ? ` — ${check.sanitized.appName}` : ''}`,
      `Dari: ${check.sanitized.senderName} (${check.sanitized.senderEmail})`,
      '',
      check.sanitized.message,
    ].join('\n');

    setComposedMail({ mailtoHref, plainSummary });
    window.location.href = mailtoHref;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#09090B]">
      <TopBar
        activeView={
          viewMode === 'privacy-index' ||
          viewMode === 'privacy-app' ||
          viewMode === 'delete-index' ||
          viewMode === 'delete-app'
            ? 'privacy'
            : viewMode === 'blog-index' || viewMode === 'blog-post'
              ? 'blog'
              : viewMode === 'web'
                ? 'app'
                : viewMode
        }
        onNavigateSection={navigateSection}
      />

      <main className="flex-1">
        {viewMode === 'app' ? (
          <AppDetailPage
            app={activeApp}
            onBackHome={() => navigateSection('karya')}
            onSelectApp={(slug) => openAppPage(slug)}
            onSendFeedbackForApp={handleFeedbackForApp}
            onOpenPrivacyPolicy={(slug) => openPrivacyPolicy(slug)}
            onOpenDataDeletion={(slug) => openDataDeletion(slug)}
          />
        ) : viewMode === 'web' ? (
          <WebProjectDetailPage
            project={activeWebProject}
            onBackHome={() => navigateSection('karya')}
            onSelectProject={(slug) => openWebPage(slug)}
            onRequestSimilarProject={handleRequestSimilarWeb}
          />
        ) : viewMode === 'blog-index' ? (
          <BlogIndexPage
            key={blogFilterTag}
            initialTag={blogFilterTag}
            onSelectPost={(slug) => openBlogPage(slug)}
            onBackHome={() => navigateSection('beranda')}
          />
        ) : viewMode === 'blog-post' ? (
          <BlogPostDetailPage
            post={activeBlogPost}
            onBackHome={() => navigateSection('beranda')}
            onOpenBlogIndex={(tag) => openBlogPage(undefined, tag)}
            onSelectPost={(slug) => openBlogPage(slug)}
            onOpenAppPage={(slug) => openAppPage(slug)}
            onContactForProject={() => navigateSection('kontak')}
          />
        ) : viewMode === 'privacy-index' ? (
          <PrivacyIndexPage
            onSelectPolicy={(slug) => openPrivacyPolicy(slug)}
            onOpenDataDeletionIndex={() => openDataDeletion()}
            onBackHome={() => navigateSection('beranda')}
          />
        ) : viewMode === 'privacy-app' ? (
          <PrivacyPolicyPage
            policy={activePolicy}
            onBackHome={() => navigateSection('beranda')}
            onOpenAppPage={(slug) => openAppPage(slug)}
            onOpenDataDeletion={(slug) => openDataDeletion(slug)}
          />
        ) : viewMode === 'delete-index' ? (
          <DataDeletionIndexPage
            onSelectAppDeletion={(slug) => openDataDeletion(slug)}
            onBackHome={() => navigateSection('beranda')}
          />
        ) : viewMode === 'delete-app' ? (
          <DataDeletionPage
            guide={activeDeletionGuide}
            onBackHome={() => navigateSection('beranda')}
            onOpenAppPage={(slug) => openAppPage(slug)}
            onOpenPrivacyPage={(slug) => openPrivacyPolicy(slug)}
          />
        ) : (
          <>
            {/* Section 1: Architectural Developer Portfolio & Storefront Hero */}
            <section
              id="beranda"
              className="relative overflow-hidden bg-gradient-to-br from-[#F4FAF7] via-[#FAFAFA] to-[#EEF7F4] border-b border-zinc-200/80"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-arch-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-16 w-[420px] h-[420px] rounded-full bg-teal-400/[0.16] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-12 right-[12%] w-80 h-80 rounded-full bg-sky-300/[0.14] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-10 w-[440px] h-[440px] rounded-full bg-emerald-500/[0.16] blur-3xl"
              />
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-11 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-center">
                  <div className="md:col-span-6 flex flex-col justify-center">
                    <div className="inline-flex self-start items-center gap-2.5 mb-3.5 md:mb-4 lg:mb-5 px-2.5 py-1 rounded-full bg-white/60 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_-6px_rgba(9,9,11,0.1)]">
                      <div className="w-6 h-6 rounded-full overflow-hidden border border-white bg-white shrink-0 shadow-xs">
                        <AppImage
                          src={DEV_LOGO_PATH}
                          alt="Logo resmi Siuplug Dev"
                          title="Siuplug Dev"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs font-medium text-zinc-700 pr-1">
                        Siuplug Dev · Web & Aplikasi Android
                      </p>
                    </div>

                    <h1 className="font-display text-[1.65rem] sm:text-3xl md:text-[1.95rem] lg:text-[2.65rem] font-extrabold tracking-[-0.025em] text-zinc-950 leading-[1.14] text-balance">
                      Bikin website rapi dan aplikasi Android yang enak dipakai sehari-hari.
                    </h1>

                    <p className="mt-3 md:mt-3.5 lg:mt-4 text-sm lg:text-base text-zinc-600 leading-[1.6] lg:leading-[1.65] max-w-lg">
                      Halo, selamat datang di Siuplug Dev. Tempat saya menyimpan kumpulan aplikasi Android di Google Play, arsip desain web, serta tulisan ringan soal teknologi dan keseharian. Kalau sedang butuh bantuan bikin web atau aplikasi, boleh banget ngobrol santai dulu.
                    </p>

                    <div className="mt-5 md:mt-6 lg:mt-7 flex flex-wrap items-center gap-3.5">
                      <a
                        href="#kontak"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateSection('kontak');
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_10px_24px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] hover:bg-[#016E4D] transition-all whitespace-nowrap"
                      >
                        <span>Kirim Pesan</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <a
                        href={PLAY_STORE_DEVELOPER_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-zinc-700 bg-white/55 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_-6px_rgba(9,9,11,0.1)] hover:bg-white/80 hover:text-zinc-950 transition-all whitespace-nowrap"
                      >
                        <span>Google Play</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Minimalist Browser-Framed Liquid Glass Studio Showcase */}
                  <div className="md:col-span-6">
                    <div className="relative max-w-[540px] md:ml-auto w-full rounded-2xl border border-white/90 ring-1 ring-zinc-900/[0.06] bg-white/52 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_26px_64px_-24px_rgba(9,9,11,0.2)] overflow-hidden p-1.5">
                      <div className="rounded-[14px] overflow-hidden border border-white/80 bg-white/50">
                        <div className="h-9 px-4 bg-white/65 backdrop-blur-xl border-b border-white/70 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300/80" />
                          </div>
                          <span className="font-mono text-[11px] text-zinc-500 truncate">
                            siuplug-dev.web.app
                          </span>
                          <span className="text-[11px] font-medium text-[#01875F]">
                            Web · Android
                          </span>
                        </div>
                        <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                          <AppImage
                            src={EDITORIAL_HERO_PATH}
                            alt="Suasana ruang kerja pengembangan website dan aplikasi mobile Siuplug Dev"
                            title="Siuplug Dev Workspace"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Full-Width 4-Column Liquid Glass Facts Strip */}
                <div className="mt-7 md:mt-9 lg:mt-10 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 lg:gap-4">
                  <div className="relative rounded-2xl bg-white/52 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-16px_rgba(9,9,11,0.16)] p-3.5 md:p-4 lg:p-5">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
                    <div className="font-display text-base md:text-lg lg:text-xl font-bold text-zinc-950 tracking-tight">
                      Web & Android
                    </div>
                    <div className="text-[11px] sm:text-xs text-zinc-600 mt-0.5 sm:mt-1">Fokus Pengerjaan</div>
                  </div>
                  <div className="relative rounded-2xl bg-white/52 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-16px_rgba(9,9,11,0.16)] p-3.5 md:p-4 lg:p-5">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
                    <div className="font-display text-base md:text-lg lg:text-xl font-bold text-zinc-950 tracking-tight tabular-nums">
                      {OFFICIAL_APPS.length} Aplikasi
                    </div>
                    <div className="text-[11px] sm:text-xs text-zinc-600 mt-0.5 sm:mt-1">Tersedia di Google Play</div>
                  </div>
                  <div className="relative rounded-2xl bg-white/52 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-16px_rgba(9,9,11,0.16)] p-3.5 md:p-4 lg:p-5">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
                    <div className="font-display text-base md:text-lg lg:text-xl font-bold text-zinc-950 tracking-tight tabular-nums">
                      {WEB_PORTFOLIO_PROJECTS.length} Arsip Web
                    </div>
                    <div className="text-[11px] sm:text-xs text-zinc-600 mt-0.5 sm:mt-1">Contoh Rancangan Situs</div>
                  </div>
                  <div className="relative rounded-2xl bg-white/52 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-16px_rgba(9,9,11,0.16)] p-3.5 md:p-4 lg:p-5">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
                    <div className="font-display text-base md:text-lg lg:text-xl font-bold text-zinc-950 tracking-tight">
                      Buka Obrolan
                    </div>
                    <div className="text-[11px] sm:text-xs text-zinc-600 mt-0.5 sm:mt-1">Buat Usaha, Tim & Komunitas</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Developer Services & Capabilities Bento Grid (#layanan) */}
            <section
              id="layanan"
              className="relative overflow-hidden bg-gradient-to-br from-[#F4FAF7] via-[#FAFAFA] to-[#EFF6F8]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-16 w-[400px] h-[400px] rounded-full bg-emerald-500/[0.15] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-72 rounded-full bg-sky-300/[0.12] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-12 w-[400px] h-[400px] rounded-full bg-teal-400/[0.15] blur-3xl"
              />

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 md:py-14 lg:py-20">
                <div className="mb-7 md:mb-9 lg:mb-10">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                      Yang Bisa Dibantu
                    </p>
                    <h2 className="font-display text-2xl sm:text-[2rem] font-bold text-zinc-950 tracking-[-0.02em] leading-[1.2] text-balance">
                      Bisa bantu bikin website, web catatan, sampai aplikasi Android.
                    </h2>
                    <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed hidden lg:block">
                      Kalau usaha atau kegiatan Anda butuh tampilan web yang lebih rapi atau aplikasi ringan buat dipakai tim, kita bisa mulai dari obrolan santai dulu.
                    </p>
                  </div>
                </div>

                {/* Mobile & Tablet Compact 2x2 Liquid Glass Tiles */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:hidden">
                  {DEVELOPER_SERVICES.map((service) => (
                    <button
                      key={service.index}
                      type="button"
                      onClick={() => handleRequestService(service)}
                      className="group relative text-left rounded-2xl bg-white/54 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_14px_32px_-16px_rgba(9,9,11,0.16)] p-4 sm:p-5 flex flex-col justify-between gap-3 active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                      />
                      <h3 className="font-display text-sm sm:text-base font-bold text-zinc-950 tracking-tight leading-snug">
                        {service.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#01875F]">
                        <span>Tanya Layanan Ini</span>
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </span>
                    </button>
                  ))}
                </div>

                {/* Desktop Liquid Glass Service Cards */}
                <div className="hidden lg:grid lg:grid-cols-2 gap-6">
                  {DEVELOPER_SERVICES.map((service) => (
                    <article
                      key={service.index}
                      className="group relative rounded-2xl bg-white/54 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_18px_42px_-18px_rgba(9,9,11,0.15)] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/72 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_22px_48px_-18px_rgba(1,135,95,0.18)]"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                      />
                      <div className="p-6 pb-5">
                        <h3 className="font-display text-lg font-bold text-zinc-950 tracking-tight leading-[1.35]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-zinc-600 leading-[1.6]">
                          {service.summary}
                        </p>
                      </div>

                      <div className="px-6 py-4 bg-white/35 backdrop-blur-md border-t border-white/70 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => handleRequestService(service)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] transition-colors whitespace-nowrap cursor-pointer shrink-0"
                        >
                          <span>Tanya Layanan Ini</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 3: App Portfolio Showcase (#karya) */}
            <section
              id="karya"
              className="relative overflow-hidden bg-gradient-to-b from-[#F5FAF8] via-[#FAFAFA] to-[#EFF7F4] border-t border-zinc-200/80"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-16 -right-12 w-[420px] h-[420px] rounded-full bg-emerald-500/[0.15] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[45%] left-[25%] w-[460px] h-80 rounded-full bg-sky-300/[0.12] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-24 -left-16 w-[420px] h-[420px] rounded-full bg-teal-400/[0.15] blur-3xl"
              />

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 md:py-14 lg:py-20">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 md:gap-6 mb-6 md:mb-8 lg:mb-9">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                    Aplikasi di Google Play
                  </p>
                  <h2 className="font-display text-2xl sm:text-[2rem] font-bold text-zinc-950 tracking-[-0.02em] leading-[1.2] text-balance">
                    {OFFICIAL_APPS.length} aplikasi sederhana yang lahir dari kebutuhan sehari-hari.
                  </h2>
                  <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed hidden lg:block">
                    Mulai dari urusan kas RT, kocokan arisan, catatan barang rumah, cek komposisi jajanan kemasan, sampai layar browser penuh—semuanya bisa dicoba gratis di Google Play.
                  </p>
                </div>

                <div className="relative w-full md:w-64 lg:w-72 shrink-0">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari aplikasi..."
                    aria-label="Cari aplikasi Siuplug Dev"
                    className="w-full rounded-xl border border-zinc-900/10 bg-white/65 backdrop-blur-xl backdrop-saturate-150 pl-10 pr-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_-2px_rgba(9,9,11,0.05)] focus:bg-white/90 focus:border-[#01875F]/50 focus:outline-none focus:ring-4 focus:ring-[#01875F]/12 transition-all"
                  />
                </div>
              </div>

              {/* Category Filter Segmented Control */}
              <div
                className="flex lg:inline-flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full p-1 bg-white/60 backdrop-blur-xl border border-zinc-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] rounded-xl mb-7 lg:mb-10"
                role="tablist"
                aria-label="Filter kategori karya"
              >
                {activeCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-white text-gray-950 shadow-xs ring-1 ring-black/5'
                        : 'text-gray-600 hover:text-gray-950'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredApps.length === 0 ? (
                <div className="bg-white/75 backdrop-blur-xl border border-gray-200 rounded-xl p-10 text-center space-y-3">
                  <p className="text-sm font-semibold text-gray-950">
                    Tidak ada aplikasi yang sesuai dengan pencarian Anda.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('Semua');
                      setSearchQuery('');
                    }}
                    className="text-sm font-semibold text-[#01875F] hover:underline cursor-pointer"
                  >
                    Tampilkan Semua Aplikasi
                  </button>
                </div>
              ) : (
                <>
                  {/* Mobile & Tablet Compact Liquid Glass Launcher Tiles (Icon + Title Only) */}
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-3.5 lg:hidden">
                    {filteredApps.map((item) => (
                      <a
                        key={item.id}
                        href={`/apps/${item.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          openAppPage(item.slug);
                        }}
                        className="group relative rounded-2xl bg-white/62 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-14px_rgba(9,9,11,0.16)] p-3 sm:p-4 flex flex-col items-center justify-start gap-2 sm:gap-2.5 text-center active:scale-[0.97] hover:bg-white/80 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01875F]"
                      >
                        <AppIconBadge app={item} size="xl" />
                        <span className="font-display text-[11px] sm:text-xs font-semibold text-zinc-900 leading-tight line-clamp-2">
                          {item.title}
                        </span>
                      </a>
                    ))}
                  </div>

              <div className="hidden lg:block space-y-8">
                  {/* Asymmetric Flagship Liquid Glass Feature Card */}
                  {flagshipApp && (
                    <article className="relative bg-white/54 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_20px_48px_-20px_rgba(9,9,11,0.16)] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent z-10"
                      />
                      <a
                        href={`/apps/${flagshipApp.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          openAppPage(flagshipApp.slug);
                        }}
                        className="lg:col-span-6 h-full bg-white/40 text-left cursor-pointer group overflow-hidden block border-r border-white/60"
                      >
                        <div className="aspect-[16/10] w-full h-full overflow-hidden">
                          <AppPreviewMedia
                            app={flagshipApp}
                            className="transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      </a>

                      <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3.5">
                            <span className="font-semibold text-[#01875F]">Fokus Komunitas</span>
                            <span aria-hidden="true">·</span>
                            <span>{flagshipApp.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{flagshipApp.downloadsLabel}</span>
                          </div>

                          <div className="flex items-center gap-3 mb-2.5">
                            <AppIconBadge app={flagshipApp} size="md" />
                            <h3 className="font-display text-xl sm:text-[22px] font-bold text-zinc-950 leading-[1.3]">
                              <a
                                href={`/apps/${flagshipApp.slug}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  openAppPage(flagshipApp.slug);
                                }}
                                className="hover:text-[#01875F] transition-colors"
                              >
                                {flagshipApp.title}
                              </a>
                            </h3>
                          </div>

                          <p className="text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
                            {flagshipApp.tagline}
                          </p>
                          <p className="mt-2.5 text-sm text-zinc-600 leading-[1.6] line-clamp-3">
                            {flagshipApp.description}
                          </p>
                        </div>

                        <div className="pt-5 border-t border-white/70 space-y-4">
                          <div className="flex items-center gap-3 text-xs text-zinc-500 font-mono tabular-nums">
                            <span>v{flagshipApp.version}</span>
                            <span aria-hidden="true">·</span>
                            <span>{flagshipApp.sizeMb} MB</span>
                            <span aria-hidden="true">·</span>
                            <span>Rating {flagshipApp.ratingAvg.toFixed(1)}</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3">
                            <a
                              href={flagshipApp.playStoreUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_20px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all whitespace-nowrap"
                            >
                              <span>Unduh di Play Store</span>
                              <ExternalLink className="w-4 h-4" />
                            </a>
                            <a
                              href={`/apps/${flagshipApp.slug}`}
                              onClick={(e) => {
                                e.preventDefault();
                                openAppPage(flagshipApp.slug);
                              }}
                              className="px-4 py-2.5 text-sm font-semibold text-zinc-700 bg-white/60 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] hover:bg-white/85 transition-all whitespace-nowrap"
                            >
                              Lihat Halaman
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  )}

                  {/* Remaining Apps in Balanced Liquid Glass Grid */}
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 ${
                      gridApps.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
                    } gap-6`}
                  >
                    {gridApps.map((item) => (
                      <article
                        key={item.id}
                        className="group relative bg-white/54 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_18px_40px_-18px_rgba(9,9,11,0.14)] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/74 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_22px_48px_-18px_rgba(1,135,95,0.16)]"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent z-10"
                        />
                        <a
                          href={`/apps/${item.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            openAppPage(item.slug);
                          }}
                          className="text-left flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01875F]"
                        >
                          <div className="aspect-[16/9] max-h-[250px] w-full overflow-hidden bg-white/40 border-b border-white/70">
                            <AppPreviewMedia
                              app={item}
                              className="transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          </div>

                          <div className="p-5 sm:p-6 flex-1 flex flex-col">
                            <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                              <span>{item.category}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{item.downloadsLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{item.sizeMb} MB</span>
                            </div>

                            <div className="flex items-center gap-3 mb-2">
                              <AppIconBadge app={item} size="md" />
                              <h3 className="font-display text-[17px] sm:text-lg font-bold text-zinc-950 group-hover:text-[#01875F] transition-colors leading-[1.35]">
                                {item.title}
                              </h3>
                            </div>

                            <p className="text-sm text-zinc-600 leading-[1.6] flex-1">
                              {item.tagline}
                            </p>
                          </div>
                        </a>

                        <div className="px-5 sm:px-6 py-3.5 bg-white/35 backdrop-blur-md border-t border-white/70 flex items-center justify-end gap-4">
                          <a
                            href={item.playStoreUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] transition-colors"
                          >
                            <span>Google Play</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
                </>
              )}

              {/* Subsection 3B: Web Design Portfolio Showcase (Archived Works) */}
              <div id="portofolio-web" className="mt-10 md:mt-12 lg:mt-14 pt-10 md:pt-12 border-t border-zinc-200">
                <div className="mb-6 md:mb-8">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                      Arsip Rancangan Web
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-gray-950 tracking-[-0.015em] leading-[1.25] text-balance">
                      {WEB_PORTFOLIO_PROJECTS.length} contoh tampilan website dari proyek sebelumnya.
                    </h3>
                    <p className="mt-2.5 text-sm text-gray-600 leading-relaxed hidden lg:block">
                      Domain aslinya memang sudah tidak aktif lagi, tapi tampilannya masih disimpan di sini siapa tahu bisa jadi gambaran gaya desain buat Anda.
                    </p>
                  </div>
                </div>

                {/* Mobile & Tablet Compact Liquid Glass Web Tiles (Thumbnail + Title Only) */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:hidden">
                  {WEB_PORTFOLIO_PROJECTS.map((project) => (
                    <a
                      key={project.id}
                      href={`/web/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openWebPage(project.slug);
                      }}
                      className="group rounded-2xl bg-white/62 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_28px_-14px_rgba(9,9,11,0.16)] p-2 sm:p-3 flex flex-col gap-2 active:scale-[0.97] hover:bg-white/80 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01875F]"
                    >
                      <div className="aspect-square w-full overflow-hidden rounded-xl bg-zinc-100 border border-zinc-200/60">
                        <AppImage
                          src={project.screenshots[0]}
                          alt={`Pratinjau desain website ${project.title}`}
                          title={project.title}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <span className="font-display text-[11px] sm:text-xs font-semibold text-zinc-900 leading-tight line-clamp-2 text-center px-0.5 pb-0.5">
                        {project.title}
                      </span>
                    </a>
                  ))}
                </div>

                {/* Desktop Full Web Portfolio Cards */}
                <div className="hidden lg:grid lg:grid-cols-3 gap-6">
                  {WEB_PORTFOLIO_PROJECTS.map((project) => (
                    <article
                      key={project.id}
                      className="group relative bg-white/54 backdrop-blur-2xl backdrop-saturate-150 border border-white/90 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_18px_40px_-18px_rgba(9,9,11,0.14)] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/74 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_22px_48px_-18px_rgba(1,135,95,0.16)]"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent z-10"
                      />
                      <a
                        href={`/web/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          openWebPage(project.slug);
                        }}
                        className="flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01875F]"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-white/40 border-b border-white/70">
                          <AppImage
                            src={project.screenshots[0]}
                            alt={`Pratinjau desain website ${project.title}`}
                            title={project.title}
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>

                        <div className="p-5 sm:p-6 flex-1 flex flex-col">
                          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>Arsip Web</span>
                          </div>

                          <h4 className="font-display text-[17px] sm:text-lg font-bold text-zinc-950 group-hover:text-[#01875F] transition-colors leading-[1.35] mb-2">
                            {project.title}
                          </h4>

                          <p className="text-sm text-zinc-600 leading-[1.6] flex-1">
                            {project.tagline}
                          </p>
                        </div>
                      </a>

                      <div className="px-5 sm:px-6 py-3.5 bg-white/35 backdrop-blur-md border-t border-white/70 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => handleRequestSimilarWeb(project)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] transition-colors cursor-pointer"
                        >
                          <span>Tanya Model Ini</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              </div>
            </section>

            {/* Section 3B: Blog & Artikel Santai (SEO Editorial Showcase) */}
            <section
              id="blog"
              className="relative overflow-hidden bg-gradient-to-br from-[#F4FAF7] via-[#FAFAFA] to-[#EFF6F8] border-t border-zinc-200/80"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-20 left-[8%] w-[420px] h-[420px] rounded-full bg-emerald-500/[0.14] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-72 rounded-full bg-sky-300/[0.11] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-16 right-[6%] w-[420px] h-[420px] rounded-full bg-teal-400/[0.14] blur-3xl"
              />

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 md:py-14 lg:py-20">
                <div className="mb-6 md:mb-8">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                      Blog & Cerita
                    </p>
                    <h2 className="font-display text-2xl sm:text-[2rem] font-bold text-zinc-950 tracking-[-0.02em] leading-[1.2] text-balance">
                      Catatan santai soal teknologi, keseharian, dan tips ringan.
                    </h2>
                    <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed hidden lg:block">
                      Dari cerita di balik aplikasi, ekonomi warga, dan desain website hingga obrolan soal kas lingkungan, pendidikan digital, dan kebiasaan sehat keluarga.
                    </p>
                  </div>
                </div>

                {/* Tag Filter Bar */}
                <div
                  className="flex lg:flex-wrap items-center gap-1.5 md:gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0 mb-6 md:mb-8 lg:mb-9"
                  role="tablist"
                  aria-label="Filter topik blog"
                >
                  {(['Semua', ...BLOG_TAGS] as const).map((tag) => {
                    const isSelected = homeBlogTag === tag;
                    return (
                      <button
                        key={tag}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setHomeBlogTag(tag)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-[#01875F] text-white shadow-[0_6px_16px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.25)]'
                            : 'bg-white/60 backdrop-blur-xl border border-white/90 ring-1 ring-zinc-900/[0.06] text-zinc-700 hover:bg-white/85 hover:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]'
                        }`}
                      >
                        {tag === 'Semua' ? `Semua (${BLOG_POSTS.length})` : `#${tag}`}
                      </button>
                    );
                  })}
                </div>

                {/* Mobile & Tablet Compact Liquid Glass Blog Tiles (Thumbnail + Title Only) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 lg:hidden">
                  {homeBlogPosts.map((post) => (
                    <a
                      key={post.id}
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openBlogPage(post.slug);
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
                      <h3 className="font-display text-xs sm:text-[13px] font-semibold text-zinc-900 leading-snug line-clamp-2 px-0.5 pb-0.5">
                        {post.title}
                      </h3>
                    </a>
                  ))}
                </div>

                {/* Desktop Curated 6-Card Liquid Glass Grid */}
                <div className="hidden lg:grid lg:grid-cols-3 gap-6">
                  {homeBlogPosts.map((post) => (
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
                          openBlogPage(post.slug);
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
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-zinc-500 mb-2">
                            <span className="font-semibold text-[#01875F]">{post.tags[0]}</span>
                            <span aria-hidden="true">·</span>
                            <time dateTime={post.publishedIso}>{post.publishedAt}</time>
                            <span aria-hidden="true">·</span>
                            <span>{post.readingMinutes} mnt baca</span>
                          </div>

                          <h3 className="font-display text-[17px] font-bold text-zinc-950 group-hover:text-[#01875F] transition-colors leading-[1.35] mb-2">
                            {post.title}
                          </h3>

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
                              onClick={() => openBlogPage(undefined, tag)}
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
                            openBlogPage(post.slug);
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

                <div className="mt-8 md:mt-10 flex justify-center">
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      openBlogPage(undefined, homeBlogTag === 'Semua' ? undefined : homeBlogTag);
                    }}
                    className="inline-flex items-center gap-2 px-5 md:px-6 py-2.5 md:py-3 text-sm font-semibold text-zinc-900 bg-white/60 backdrop-blur-2xl border border-white/90 ring-1 ring-zinc-900/[0.06] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-12px_rgba(9,9,11,0.16)] hover:bg-white/85 transition-all"
                  >
                    <span>
                      {homeBlogTag === 'Semua'
                        ? `Jelajahi Semua ${BLOG_POSTS.length} Artikel Blog`
                        : `Lihat Semua Artikel Bertag #${homeBlogTag}`}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#01875F]" />
                  </a>
                </div>
              </div>
            </section>

            {/* Section 4: Developer Profile & Engineering Principles */}
            <section id="tentang" className="relative overflow-hidden bg-[#0B0E11] text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#34D399]/35 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[#01875F]/18 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 w-80 h-80 rounded-full bg-teal-500/14 blur-3xl"
              />
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-13 lg:py-20">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 lg:gap-12 items-center">
                  <div className="md:col-span-5 space-y-4 lg:space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 md:w-9 md:h-9 rounded-full overflow-hidden border border-white/15 shrink-0">
                        <AppImage
                          src={DEV_LOGO_PATH}
                          alt="Logo Siuplug Dev"
                          title="Siuplug Dev"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs font-medium text-[#34D399] tracking-wide">
                        Sedikit Tentang Pembuatnya
                      </p>
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.22] text-balance">
                      Lebih suka bikin alat sederhana yang benar-benar kepakai daripada fitur yang terlalu ramai.
                    </h2>
                    <p className="text-sm lg:text-[15px] text-gray-300 leading-relaxed tracking-[0.01em] line-clamp-4 lg:line-clamp-none">
                      Kebanyakan aplikasi di sini awalnya berangkat dari kebutuhan sekitar kita—seperti mencatat iuran warga di Kelola, kocokan di Arisan, daftar barang rumah di Tory, ngecek kemasan makanan di IniApa, sampai layar penuh di Fullscreen Browser. Kebiasaan yang sama saya bawa saat bantu ngerjain web atau aplikasi untuk orang lain: ringkas, jelas, dan nggak bikin pusing pemakainya.
                    </p>

                    <div className="pt-1 md:pt-2 flex flex-wrap items-center gap-5 md:gap-6">
                      <a
                        href="#kontak"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateSection('kontak');
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] hover:text-white transition-colors"
                      >
                        <span>Kirim Pesan</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <a
                        href={PLAY_STORE_DEVELOPER_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                      >
                        <span>Lihat di Google Play</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Proportional 2x2 Dark Liquid Glass Principle Tiles */}
                  <div
                    id="prinsip"
                    className="md:col-span-7 grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:gap-4"
                  >
                    {ENGINEERING_PRINCIPLES.map((item) => (
                      <div
                        key={item.index}
                        className="relative rounded-2xl bg-white/[0.06] backdrop-blur-2xl backdrop-saturate-150 border border-white/15 ring-1 ring-inset ring-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_16px_36px_-18px_rgba(0,0,0,0.65)] p-3.5 sm:p-4 lg:p-5 flex flex-col justify-between gap-2"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
                        <div className="space-y-1.5">
                          <span className="block font-mono text-[11px] sm:text-xs font-semibold text-[#34D399] tabular-nums">
                            {item.index}
                          </span>
                          <h3 className="font-display text-[13px] sm:text-[15px] lg:text-base font-semibold text-white tracking-tight leading-snug">
                            {item.title}
                          </h3>
                        </div>
                        <p className="hidden lg:block text-[13px] text-gray-300/90 leading-[1.55]">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Section 5: Static Project Inquiry & Support Section */}
            <section
              id="kontak"
              className="relative overflow-hidden bg-gradient-to-br from-[#F2F9F6] via-[#FAFAFA] to-[#EEF5F7] border-t border-zinc-200/80"
            >
              {/* Subtle ambient refraction backdrop for frosted liquid glass */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-arch-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 right-[12%] w-[420px] h-[420px] rounded-full bg-emerald-500/[0.15] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 left-[8%] lg:left-auto lg:right-[32%] w-[400px] h-[400px] rounded-full bg-teal-400/[0.14] blur-3xl"
              />

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 lg:py-20">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 lg:gap-12 items-start">
                  <div className="md:col-span-5 space-y-4 lg:space-y-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                        Kontak
                      </p>
                      <h2 className="font-display text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold text-gray-950 tracking-[-0.02em] leading-[1.2] text-balance">
                        Mau tanya-tanya soal web, aplikasi, atau kasih masukan?
                      </h2>
                      <p className="mt-3 lg:mt-4 text-sm lg:text-[15px] text-gray-600 leading-relaxed hidden lg:block">
                        Nggak harus sudah punya konsep matang. Cerita saja dulu keperluannya apa, atau kirim saran soal aplikasi yang pernah Anda coba. Pesannya bakal langsung disiapkan ke email di bawah ini.
                      </p>
                    </div>

                    <dl className="pt-4 lg:pt-6 border-t border-zinc-200/80 grid grid-cols-1 gap-3 lg:gap-4 text-sm">
                      <div>
                        <dt className="text-xs text-gray-500">Email</dt>
                        <dd className="mt-1 flex flex-wrap items-center gap-3">
                          <a
                            href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                            className="inline-flex items-center gap-2 font-medium text-gray-950 hover:text-[#01875F] transition-colors"
                          >
                            <Mail className="w-4 h-4 text-[#01875F]" />
                            <span>{STUDIO_CONTACT_EMAIL}</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/60 backdrop-blur-md border border-zinc-200/80 text-xs font-medium text-gray-600 hover:text-gray-950 hover:bg-white/90 transition-all cursor-pointer"
                          >
                            {emailCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#01875F]" />
                                <span className="text-[#01875F]">Disalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Salin</span>
                              </>
                            )}
                          </button>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Halaman Google Play Developer</dt>
                        <dd className="mt-1">
                          <a
                            href={PLAY_STORE_DEVELOPER_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-gray-950 hover:text-[#01875F] transition-colors"
                          >
                            <span>Siuplug Dev di Google Play</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Arsip Desain Web di Instagram</dt>
                        <dd className="mt-1">
                          <a
                            href={INSTAGRAM_PORTFOLIO_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-gray-950 hover:text-[#01875F] transition-colors"
                          >
                            <span>instagram.com/plugtheair</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="md:col-span-7">
                    <form
                      onSubmit={handleInquirySubmit}
                      className="relative rounded-2xl bg-white/55 backdrop-blur-2xl backdrop-saturate-150 border border-white/85 ring-1 ring-zinc-900/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_24px_60px_-24px_rgba(9,9,11,0.15)] p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-5"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="senderName"
                            className="block text-xs font-semibold text-zinc-700 mb-1.5"
                          >
                            Nama Anda
                          </label>
                          <input
                            id="senderName"
                            type="text"
                            value={inquiryForm.senderName}
                            onChange={(e) =>
                              setInquiryForm((p) => ({ ...p, senderName: e.target.value }))
                            }
                            maxLength={80}
                            placeholder="Nama lengkap"
                            className="w-full rounded-xl border border-zinc-900/10 bg-white/60 backdrop-blur-xl backdrop-saturate-150 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_-2px_rgba(9,9,11,0.05)] hover:bg-white/75 focus:bg-white/85 focus:border-[#01875F]/50 focus:outline-none focus:ring-4 focus:ring-[#01875F]/12 transition-all"
                            required
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="senderEmail"
                            className="block text-xs font-semibold text-zinc-700 mb-1.5"
                          >
                            Alamat Email
                          </label>
                          <input
                            id="senderEmail"
                            type="email"
                            value={inquiryForm.senderEmail}
                            onChange={(e) =>
                              setInquiryForm((p) => ({ ...p, senderEmail: e.target.value }))
                            }
                            maxLength={254}
                            placeholder="nama@email.com"
                            className="w-full rounded-xl border border-zinc-900/10 bg-white/60 backdrop-blur-xl backdrop-saturate-150 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_-2px_rgba(9,9,11,0.05)] hover:bg-white/75 focus:bg-white/85 focus:border-[#01875F]/50 focus:outline-none focus:ring-4 focus:ring-[#01875F]/12 transition-all"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <span
                            id="inquiryTopicLabel"
                            className="block text-xs font-semibold text-zinc-700 mb-1.5"
                          >
                            Topik
                          </span>
                          <GlassSelect
                            id="inquiryTopic"
                            labelId="inquiryTopicLabel"
                            value={inquiryForm.topic}
                            options={INQUIRY_TOPICS.map((topic) => ({
                              value: topic,
                              label: topic,
                            }))}
                            onChange={(nextValue) =>
                              setInquiryForm((p) => ({
                                ...p,
                                topic: nextValue as InquiryTopic,
                              }))
                            }
                          />
                        </div>

                        <div>
                          <span
                            id="inquiryAppLabel"
                            className="block text-xs font-semibold text-zinc-700 mb-1.5"
                          >
                            Produk / Referensi Terkait (Opsional)
                          </span>
                          <GlassSelect
                            id="inquiryApp"
                            labelId="inquiryAppLabel"
                            value={inquiryForm.appName}
                            options={[
                              { value: '', label: 'Proyek Baru / Umum' },
                              ...OFFICIAL_APPS.map((app) => ({
                                value: app.title,
                                label: app.title,
                              })),
                            ]}
                            onChange={(nextValue) =>
                              setInquiryForm((p) => ({ ...p, appName: nextValue }))
                            }
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="inquiryMessage"
                          className="block text-xs font-semibold text-zinc-700 mb-1.5"
                        >
                          Detail Kebutuhan atau Pesan
                        </label>
                        <textarea
                          id="inquiryMessage"
                          value={inquiryForm.message}
                          onChange={(e) =>
                            setInquiryForm((p) => ({ ...p, message: e.target.value }))
                          }
                          maxLength={1500}
                          rows={4}
                          placeholder="Ceritakan website atau aplikasi yang ingin dibuat, target kebutuhan Anda, atau masukan terkait aplikasi Siuplug Dev..."
                          className="w-full rounded-xl border border-zinc-900/10 bg-white/60 backdrop-blur-xl backdrop-saturate-150 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_-2px_rgba(9,9,11,0.05)] hover:bg-white/75 focus:bg-white/85 focus:border-[#01875F]/50 focus:outline-none focus:ring-4 focus:ring-[#01875F]/12 transition-all"
                          required
                        />
                      </div>

                      {inquiryError && (
                        <div className="rounded-xl px-4 py-3 text-sm border bg-red-50/85 backdrop-blur-md border-red-200/80 text-red-800">
                          {inquiryError}
                        </div>
                      )}

                      {composedMail && (
                        <div className="rounded-xl px-4 py-3.5 text-sm border bg-[#E6F4EF]/80 backdrop-blur-md border-[#01875F]/25 text-[#016E4D] space-y-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                            <span>
                              Draf email telah disiapkan untuk dikirim ke{' '}
                              <span className="font-semibold">{STUDIO_CONTACT_EMAIL}</span>. Jika
                              aplikasi email Anda belum terbuka otomatis, gunakan tombol di bawah.
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2.5 pl-6">
                            <a
                              href={composedMail.mailtoHref}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#01875F] rounded-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-[#016E4D] transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              <span>Buka Aplikasi Email</span>
                            </a>
                            <button
                              type="button"
                              onClick={handleCopyDraft}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-700 bg-white/75 backdrop-blur-md border border-zinc-200/90 rounded-lg hover:bg-white transition-colors cursor-pointer"
                            >
                              {draftCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-[#01875F]" />
                                  <span className="text-[#01875F]">Draf Disalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Salin Isi Pesan</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-4 pt-1">
                        <span className="text-xs text-zinc-500 tabular-nums">
                          {inquiryForm.message.length}/1500 karakter
                        </span>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_10px_24px_-6px_rgba(1,135,95,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all cursor-pointer whitespace-nowrap"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Kirim via Email</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Quiet Editorial Liquid Glass Footer */}
      <footer className="bg-white/75 backdrop-blur-xl backdrop-saturate-150 border-t border-zinc-200/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Siuplug Dev — Developer Aplikasi Android & Website.
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2 sm:gap-6">
            <a
              href="#layanan"
              onClick={(e) => {
                e.preventDefault();
                navigateSection('layanan');
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Layanan
            </a>
            <a
              href="#karya"
              onClick={(e) => {
                e.preventDefault();
                navigateSection('karya');
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Karya
            </a>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                openBlogPage();
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Blog
            </a>
            <a
              href="#tentang"
              onClick={(e) => {
                e.preventDefault();
                navigateSection('tentang');
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Tentang
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                openPrivacyPolicy();
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Kebijakan Privasi
            </a>
            <a
              href="/delete-data"
              onClick={(e) => {
                e.preventDefault();
                openDataDeletion();
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Penghapusan Data
            </a>
            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                navigateSection('kontak');
              }}
              className="hover:text-gray-950 transition-colors"
            >
              Kontak
            </a>
            <a
              href={PLAY_STORE_DEVELOPER_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-950 transition-colors"
            >
              Google Play
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StudioWebsiteContent />
    </ErrorBoundary>
  );
}
