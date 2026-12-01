import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
  LayoutDashboard,
  Mail,
  Search,
  Smartphone,
  Wrench,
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
  TECH_STACK_ITEMS,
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
  getPrivacyPolicyByPackageId,
  getPrivacyPolicyBySlug,
} from './data/privacyPolicies';
import {
  APP_DATA_DELETION_GUIDES,
  getDataDeletionGuideBySlug,
} from './data/dataDeletion';

const SERVICE_ICONS = [Globe, LayoutDashboard, Smartphone, Wrench] as const;

const ENGINEERING_PRINCIPLES = [
  {
    index: '01.',
    title: 'Berangkat dari Masalah Nyata',
    detail:
      'Baik saat merancang produk sendiri maupun mengerjakan proyek website dan aplikasi klien, setiap fitur dibuat untuk langsung menjawab kebutuhan pengguna tanpa kerumitan yang tidak perlu.',
  },
  {
    index: '02.',
    title: 'Antarmuka Bersih & Responsif',
    detail:
      'Setiap website dan aplikasi Android dibangun dengan perhatian penuh pada keterbacaan, navigasi yang mudah dipahami, serta tampilan yang rapi dari layar ponsel hingga desktop.',
  },
  {
    index: '03.',
    title: 'Kode Terstruktur & Mudah Dirawat',
    detail:
      'Mengandalkan stack modern seperti React, TypeScript, Vite, Android/Kotlin, dan Firebase dengan arsitektur yang stabil, ringan, serta mudah dikembangkan di masa depan.',
  },
  {
    index: '04.',
    title: 'Komunikasi Langsung dengan Developer',
    detail:
      'Anda berdiskusi langsung dengan pengembang yang membangun produknya—mulai dari pemetaan kebutuhan, pembuatan desain, pengujian, hingga peluncuran dan pemeliharaan.',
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
              className="relative overflow-hidden bg-white border-b border-zinc-200"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-arch-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
              />
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <div className="flex items-center gap-2.5 mb-5">
                      <div className="w-8 h-8 rounded-full overflow-hidden border border-zinc-200 bg-white shrink-0 shadow-xs">
                        <AppImage
                          src={DEV_LOGO_PATH}
                          alt="Logo resmi Siuplug Dev"
                          title="Siuplug Dev"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs font-medium text-zinc-600">
                        Siuplug Dev · Developer Website & Aplikasi Android
                      </p>
                    </div>

                    <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.025em] text-zinc-950 leading-[1.12] text-balance">
                      Merancang website modern dan aplikasi Android yang bekerja nyata.
                    </h1>

                    <p className="mt-4 text-[15px] sm:text-base text-zinc-600 leading-[1.65] max-w-lg">
                      Halo, saya pengembang independen di balik Siuplug Dev. Saya membangun website perusahaan, sistem web kustom, dan aplikasi Android di Google Play—sekaligus membuka layanan pembuatan produk digital untuk bisnis maupun komunitas Anda.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <a
                        href="#kontak"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateSection('kontak');
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-lg shadow-[0_6px_18px_-4px_rgba(1,135,95,0.4)] hover:bg-[#016E4D] transition-all whitespace-nowrap"
                      >
                        <span>Diskusikan Proyek Anda</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <a
                        href="#layanan"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateSection('layanan');
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-zinc-900 bg-white/75 backdrop-blur-md border border-zinc-300/80 rounded-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white hover:border-zinc-400 transition-colors whitespace-nowrap"
                      >
                        <span>Lihat Layanan & Karya</span>
                      </a>
                      <a
                        href={PLAY_STORE_DEVELOPER_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-zinc-500 hover:text-zinc-950 transition-colors whitespace-nowrap"
                      >
                        <span>Google Play</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Minimalist Browser-Framed Studio Showcase */}
                  <div className="lg:col-span-6">
                    <div className="max-w-[540px] lg:ml-auto w-full rounded-2xl border border-zinc-200/80 ring-1 ring-inset ring-white/80 bg-white/70 backdrop-blur-xl shadow-[0_24px_60px_-24px_rgba(9,9,11,0.18)] overflow-hidden">
                      <div className="h-9 px-4 bg-white/80 backdrop-blur-md border-b border-zinc-200/70 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
                          <span className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
                          <span className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
                        </div>
                        <span className="font-mono text-[11px] text-zinc-400 truncate">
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

                {/* Full-Width 4-Column Architectural Facts Strip */}
                <div className="mt-10 pt-7 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-zinc-200">
                  <div className="lg:pr-6">
                    <div className="font-display text-lg sm:text-xl font-bold text-zinc-950 tracking-tight">
                      Web & Android
                    </div>
                    <div className="text-xs text-zinc-500 mt-1">Layanan Pengembangan Penuh</div>
                  </div>
                  <div className="lg:px-6">
                    <div className="font-display text-lg sm:text-xl font-bold text-zinc-950 tracking-tight tabular-nums">
                      {OFFICIAL_APPS.length} Aplikasi
                    </div>
                    <div className="text-xs text-zinc-500 mt-1">Rilis Aktif di Google Play</div>
                  </div>
                  <div className="lg:px-6">
                    <div className="font-display text-lg sm:text-xl font-bold text-zinc-950 tracking-tight tabular-nums">
                      {WEB_PORTFOLIO_PROJECTS.length} Karya Web
                    </div>
                    <div className="text-xs text-zinc-500 mt-1">Arsip Desain & Studi Kasus</div>
                  </div>
                  <div className="lg:pl-6">
                    <div className="font-display text-lg sm:text-xl font-bold text-zinc-950 tracking-tight">
                      Siap Kolaborasi
                    </div>
                    <div className="text-xs text-zinc-500 mt-1">Untuk UMKM, Bisnis & Komunitas</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Developer Services & Capabilities Bento Grid (#layanan) */}
            <section id="layanan" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                    Layanan & Keahlian
                  </p>
                  <h2 className="font-display text-2xl sm:text-[2rem] font-bold text-zinc-950 tracking-[-0.02em] leading-[1.2] text-balance">
                    Jasa pembuatan website, sistem web, dan aplikasi Android.
                  </h2>
                  <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed">
                    Pilih layanan yang paling sesuai dengan kebutuhan usaha, instansi, atau ide produk Anda—dikerjakan langsung dari perencanaan hingga siap rilis.
                  </p>
                </div>

                <a
                  href="#kontak"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateSection('kontak');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#01875F] hover:text-[#016E4D] transition-colors whitespace-nowrap"
                >
                  <span>Konsultasi Kebutuhan Proyek</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {DEVELOPER_SERVICES.map((service, idx) => {
                  const ServiceIcon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                  return (
                    <article
                      key={service.index}
                      className="group bg-white border border-zinc-200/90 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:border-zinc-300 hover:shadow-[0_14px_30px_-14px_rgba(9,9,11,0.12)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-[#E6F4EF] border border-[#01875F]/15 flex items-center justify-center text-[#01875F]">
                            <ServiceIcon className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-mono font-semibold text-zinc-400 tabular-nums">
                            {service.index}
                          </span>
                        </div>
                        <h3 className="font-display text-[17px] sm:text-lg font-bold text-zinc-950 tracking-tight leading-[1.35]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-zinc-600 leading-[1.6]">
                          {service.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-zinc-500">{service.deliverables}</p>
                        <button
                          type="button"
                          onClick={() => handleRequestService(service)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] transition-colors whitespace-nowrap cursor-pointer shrink-0"
                        >
                          <span>Pesan Layanan</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Clean Architectural Tech Stack Line */}
              <div className="mt-10 pt-7 border-t border-zinc-200 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                <span className="font-mono font-semibold text-zinc-500 uppercase tracking-wider">
                  Teknologi yang Digunakan
                </span>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-zinc-700 font-medium">
                  {TECH_STACK_ITEMS.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      <span>{tech}</span>
                      {idx < TECH_STACK_ITEMS.length - 1 && (
                        <span className="text-zinc-300" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 3: App Portfolio Showcase (#karya) */}
            <section id="karya" className="bg-white border-t border-zinc-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                    Bukti Karya & Portofolio Google Play
                  </p>
                  <h2 className="font-display text-2xl sm:text-[2rem] font-bold text-zinc-950 tracking-[-0.02em] leading-[1.2] text-balance">
                    {OFFICIAL_APPS.length} aplikasi aktif yang saya bangun dari nol.
                  </h2>
                  <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed">
                    Setiap aplikasi berikut dirancang, dikembangkan, dan dirilis ke Google Play Store—menjadi standar kualitas kode serta antarmuka untuk proyek website maupun aplikasi Anda.
                  </p>
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari aplikasi..."
                    aria-label="Cari aplikasi Siuplug Dev"
                    className="w-full rounded-lg border border-gray-300 bg-white pl-10 pr-4 py-2.5 text-sm text-gray-950 placeholder:text-gray-400 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                  />
                </div>
              </div>

              {/* Category Filter Segmented Control */}
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100/80 backdrop-blur-md border border-zinc-200/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] rounded-xl mb-10"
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
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-white/95 text-gray-950 shadow-xs ring-1 ring-black/5'
                        : 'text-gray-600 hover:text-gray-950'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredApps.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-xl p-10 text-center space-y-3">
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
                <div className="space-y-8">
                  {/* Asymmetric Flagship Feature Card */}
                  {flagshipApp && (
                    <article className="bg-white border border-gray-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
                      <a
                        href={`/apps/${flagshipApp.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          openAppPage(flagshipApp.slug);
                        }}
                        className="lg:col-span-6 h-full bg-gray-100 text-left cursor-pointer group overflow-hidden block"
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
                          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3.5">
                            <span className="font-semibold text-[#01875F]">Aplikasi Unggulan</span>
                            <span aria-hidden="true">·</span>
                            <span>{flagshipApp.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{flagshipApp.downloadsLabel}</span>
                          </div>

                          <div className="flex items-center gap-3 mb-2.5">
                            <AppIconBadge app={flagshipApp} size="md" />
                            <h3 className="font-display text-xl sm:text-[22px] font-bold text-gray-950 leading-[1.3]">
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

                          <p className="text-sm sm:text-[15px] text-gray-700 leading-relaxed">
                            {flagshipApp.tagline}
                          </p>
                          <p className="mt-2.5 text-sm text-gray-500 leading-[1.6] line-clamp-3">
                            {flagshipApp.description}
                          </p>
                        </div>

                        <div className="pt-5 border-t border-gray-200 space-y-4">
                          <div className="flex items-center gap-3 text-xs text-gray-500 font-mono tabular-nums">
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
                              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors whitespace-nowrap"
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
                              className="px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                            >
                              Lihat Halaman
                            </a>
                            <a
                              href={`/privacy/${
                                getPrivacyPolicyByPackageId(flagshipApp.packageId)?.slug ||
                                flagshipApp.slug
                              }`}
                              onClick={(e) => {
                                e.preventDefault();
                                openPrivacyPolicy(
                                  getPrivacyPolicyByPackageId(flagshipApp.packageId)?.slug ||
                                    flagshipApp.slug
                                );
                              }}
                              className="text-xs font-semibold text-gray-500 hover:text-[#01875F] transition-colors whitespace-nowrap"
                            >
                              Kebijakan Privasi
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  )}

                  {/* Remaining Apps in Balanced Grid */}
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 ${
                      gridApps.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
                    } gap-6`}
                  >
                    {gridApps.map((item) => (
                      <article
                        key={item.id}
                        className="group bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      >
                        <a
                          href={`/apps/${item.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            openAppPage(item.slug);
                          }}
                          className="text-left flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01875F]"
                        >
                          <div className="aspect-[16/9] max-h-[250px] w-full overflow-hidden bg-gray-100 border-b border-gray-100">
                            <AppPreviewMedia
                              app={item}
                              className="transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          </div>

                          <div className="p-5 sm:p-6 flex-1 flex flex-col">
                            <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                              <span>{item.category}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{item.downloadsLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{item.sizeMb} MB</span>
                            </div>

                            <div className="flex items-center gap-3 mb-2">
                              <AppIconBadge app={item} size="md" />
                              <h3 className="font-display text-[17px] sm:text-lg font-bold text-gray-950 group-hover:text-[#01875F] transition-colors leading-[1.35]">
                                {item.title}
                              </h3>
                            </div>

                            <p className="text-sm text-gray-600 leading-[1.6] flex-1">
                              {item.tagline}
                            </p>
                          </div>
                        </a>

                        <div className="px-5 sm:px-6 py-3.5 bg-[#FAFAFA] border-t border-gray-200 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <a
                              href={`/apps/${item.slug}`}
                              onClick={(e) => {
                                e.preventDefault();
                                openAppPage(item.slug);
                              }}
                              className="text-xs font-semibold text-gray-700 hover:text-gray-950 transition-colors"
                            >
                              Lihat Halaman
                            </a>
                            <a
                              href={`/privacy/${
                                getPrivacyPolicyByPackageId(item.packageId)?.slug || item.slug
                              }`}
                              onClick={(e) => {
                                e.preventDefault();
                                openPrivacyPolicy(
                                  getPrivacyPolicyByPackageId(item.packageId)?.slug || item.slug
                                );
                              }}
                              className="text-xs font-medium text-gray-500 hover:text-[#01875F] transition-colors"
                            >
                              Privasi
                            </a>
                          </div>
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
              )}

              {/* Subsection 3B: Web Design Portfolio Showcase (Archived Works) */}
              <div id="portofolio-web" className="mt-14 pt-12 border-t border-gray-200">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                      Portofolio Desain Website
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-gray-950 tracking-[-0.015em] leading-[1.25] text-balance">
                      {WEB_PORTFOLIO_PROJECTS.length} rancangan website untuk sektor konsultan, kecantikan, dan lingkungan.
                    </h3>
                    <p className="mt-2.5 text-sm text-gray-600 leading-relaxed">
                      Domain lama proyek-proyek ini sudah tidak aktif; seluruh desain didokumentasikan sebagai studi kasus arsip yang bisa Anda buka detailnya.
                    </p>
                  </div>

                  <a
                    href={INSTAGRAM_PORTFOLIO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-[#01875F] transition-colors whitespace-nowrap"
                  >
                    <span>Arsip di Instagram (@plugtheair)</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {WEB_PORTFOLIO_PROJECTS.map((project) => (
                    <article
                      key={project.id}
                      className="group bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <a
                        href={`/web/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          openWebPage(project.slug);
                        }}
                        className="flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01875F]"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 border-b border-gray-100">
                          <AppImage
                            src={project.screenshots[0]}
                            alt={`Pratinjau desain website ${project.title}`}
                            title={project.title}
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>

                        <div className="p-5 sm:p-6 flex-1 flex flex-col">
                          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>Arsip Web</span>
                          </div>

                          <h4 className="font-display text-[17px] sm:text-lg font-bold text-gray-950 group-hover:text-[#01875F] transition-colors leading-[1.35] mb-2">
                            {project.title}
                          </h4>

                          <p className="text-sm text-gray-600 leading-[1.6] flex-1">
                            {project.tagline}
                          </p>
                        </div>
                      </a>

                      <div className="px-5 sm:px-6 py-3.5 bg-[#FAFAFA] border-t border-gray-200 flex items-center justify-between gap-4">
                        <a
                          href={`/web/${project.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            openWebPage(project.slug);
                          }}
                          className="text-xs font-semibold text-gray-700 hover:text-gray-950 transition-colors"
                        >
                          Lihat Studi Kasus
                        </a>
                        <button
                          type="button"
                          onClick={() => handleRequestSimilarWeb(project)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#01875F] hover:text-[#016E4D] transition-colors cursor-pointer"
                        >
                          <span>Pesan Serupa</span>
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
            <section id="blog" className="bg-[#FAFAFA] border-t border-zinc-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                      Blog & Cerita
                    </p>
                    <h2 className="font-display text-2xl sm:text-[2rem] font-bold text-zinc-950 tracking-[-0.02em] leading-[1.2] text-balance">
                      Catatan santai soal teknologi, keseharian, dan tips ringan.
                    </h2>
                    <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed">
                      Dari cerita di balik aplikasi, ekonomi warga, dan desain website hingga obrolan soal kas lingkungan, pendidikan digital, dan kebiasaan sehat keluarga.
                    </p>
                  </div>

                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      openBlogPage();
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#01875F] hover:text-[#016E4D] transition-colors whitespace-nowrap"
                  >
                    <span>Lihat Semua {BLOG_POSTS.length} Artikel</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Tag Filter Bar */}
                <div
                  className="flex flex-wrap items-center gap-2 mb-9"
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
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#01875F] text-white'
                            : 'bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-300 hover:text-zinc-950'
                        }`}
                      >
                        {tag === 'Semua' ? `Semua (${BLOG_POSTS.length})` : `#${tag}`}
                      </button>
                    );
                  })}
                </div>

                {/* Curated 6-Card Grid on Homepage */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {homeBlogPosts.map((post) => (
                    <article
                      key={post.id}
                      className="group bg-white border border-zinc-200/90 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_14px_30px_-14px_rgba(9,9,11,0.12)]"
                    >
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          openBlogPage(post.slug);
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

                      <div className="px-5 py-3.5 bg-[#FAFAFA] border-t border-zinc-100 flex items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          {post.tags.slice(0, 2).map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => openBlogPage(undefined, tag)}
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

                <div className="mt-10 flex justify-center">
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      openBlogPage(undefined, homeBlogTag === 'Semua' ? undefined : homeBlogTag);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-zinc-900 bg-white border border-zinc-300 rounded-lg hover:bg-zinc-50 hover:border-zinc-400 transition-colors"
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
                className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[#01875F]/14 blur-3xl"
              />
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  <div className="lg:col-span-5 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full overflow-hidden border border-white/15 shrink-0">
                        <AppImage
                          src={DEV_LOGO_PATH}
                          alt="Logo Siuplug Dev"
                          title="Siuplug Dev"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs font-medium text-[#34D399] tracking-wide">
                        Tentang Saya · Siuplug Dev
                      </p>
                    </div>
                    <h2 className="font-display text-2xl sm:text-[2rem] font-bold tracking-[-0.02em] leading-[1.2] text-balance">
                      Developer independen yang membangun produk sendiri sekaligus solusi digital untuk klien.
                    </h2>
                    <p className="text-[15px] text-gray-300 leading-relaxed tracking-[0.01em]">
                      Di balik Siuplug Dev, saya mengerjakan perancangan, pengembangan, hingga perilisan berbagai produk digital—mulai dari aplikasi komunitas Kelola, kocokan arisan di Arisan, inventaris keluarga Tory, pemindai nutrisi IniApa, hingga Fullscreen Browser. Pengalaman membangun produk nyata itulah yang kini saya tawarkan untuk membantu Anda membuat website, sistem web, dan aplikasi Android yang andal.
                    </p>

                    <div className="pt-3 flex flex-wrap items-center gap-6">
                      <a
                        href="#kontak"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateSection('kontak');
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] hover:text-white transition-colors"
                      >
                        <span>Ajukan Diskusi Proyek</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <a
                        href={PLAY_STORE_DEVELOPER_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                      >
                        <span>Portofolio Google Play</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div
                    id="prinsip"
                    className="lg:col-span-7 rounded-2xl bg-white/[0.04] backdrop-blur-xl backdrop-saturate-150 border border-white/12 p-6 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_20px_50px_-24px_rgba(0,0,0,0.6)] divide-y divide-white/10"
                  >
                    {ENGINEERING_PRINCIPLES.map((item) => (
                      <div key={item.index} className="py-5 first:pt-0 last:pb-0">
                        <h3 className="font-display text-[17px] sm:text-lg font-semibold text-white tracking-tight">
                          <span className="font-mono text-[#34D399] mr-3 tabular-nums">
                            {item.index}
                          </span>
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-gray-300/90 leading-[1.6] pl-0 sm:pl-10">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Section 5: Static Project Inquiry & Support Section */}
            <section id="kontak" className="bg-white border-t border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                  <div className="lg:col-span-5 space-y-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#01875F] mb-2">
                        Mulai Proyek & Kontak
                      </p>
                      <h2 className="font-display text-2xl sm:text-[2rem] font-bold text-gray-950 tracking-[-0.02em] leading-[1.2] text-balance">
                        Ingin membuat website, aplikasi Android, atau kirim masukan produk?
                      </h2>
                      <p className="mt-4 text-[15px] text-gray-600 leading-relaxed">
                        Ceritakan kebutuhan website, dasbor kustom, aplikasi Android Anda, maupun saran terkait produk Siuplug Dev. Pesan akan langsung disiapkan ke email developer resmi di bawah ini.
                      </p>
                    </div>

                    <dl className="pt-6 border-t border-gray-200 space-y-4 text-sm">
                      <div>
                        <dt className="text-xs text-gray-500">Email Resmi Pengembang</dt>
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
                            className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-950 transition-colors cursor-pointer"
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

                  <div className="lg:col-span-7">
                    <form
                      onSubmit={handleInquirySubmit}
                      className="bg-zinc-50/80 backdrop-blur-md border border-zinc-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_32px_-20px_rgba(9,9,11,0.08)] rounded-2xl p-6 sm:p-8 space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="senderName"
                            className="block text-xs font-semibold text-gray-700 mb-1.5"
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
                            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                            required
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="senderEmail"
                            className="block text-xs font-semibold text-gray-700 mb-1.5"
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
                            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="inquiryTopic"
                            className="block text-xs font-semibold text-gray-700 mb-1.5"
                          >
                            Topik
                          </label>
                          <select
                            id="inquiryTopic"
                            value={inquiryForm.topic}
                            onChange={(e) =>
                              setInquiryForm((p) => ({
                                ...p,
                                topic: e.target.value as InquiryTopic,
                              }))
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                          >
                            {INQUIRY_TOPICS.map((topic) => (
                              <option key={topic} value={topic}>
                                {topic}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="inquiryApp"
                            className="block text-xs font-semibold text-gray-700 mb-1.5"
                          >
                            Produk / Referensi Terkait (Opsional)
                          </label>
                          <select
                            id="inquiryApp"
                            value={inquiryForm.appName}
                            onChange={(e) =>
                              setInquiryForm((p) => ({ ...p, appName: e.target.value }))
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                          >
                            <option value="">Proyek Baru / Umum</option>
                            {OFFICIAL_APPS.map((app) => (
                              <option key={app.id} value={app.title}>
                                {app.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="inquiryMessage"
                          className="block text-xs font-semibold text-gray-700 mb-1.5"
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
                          className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-950 focus:border-[#01875F] focus:outline-none focus:ring-2 focus:ring-[#01875F]/20"
                          required
                        />
                      </div>

                      {inquiryError && (
                        <div className="rounded-lg px-4 py-3 text-sm border bg-red-50 border-red-200 text-red-800">
                          {inquiryError}
                        </div>
                      )}

                      {composedMail && (
                        <div className="rounded-xl px-4 py-3.5 text-sm border bg-[#E6F4EF] border-[#01875F]/25 text-[#016E4D] space-y-2.5">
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
                        <span className="text-xs text-gray-500 tabular-nums">
                          {inquiryForm.message.length}/1500 karakter
                        </span>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#01875F] rounded-lg hover:bg-[#016E4D] transition-colors cursor-pointer whitespace-nowrap"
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

      {/* Quiet Editorial Footer */}
      <footer className="bg-white border-t border-gray-200 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} Siuplug Dev — Developer Aplikasi Android & Website.
          </div>
          <div className="flex flex-wrap items-center gap-6">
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
