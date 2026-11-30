export type BlogTag =
  | 'Teknologi'
  | 'Aplikasi'
  | 'UMKM'
  | 'Keuangan'
  | 'Komunitas'
  | 'Desain Web'
  | 'Pendidikan'
  | 'Lingkungan'
  | 'Kesehatan'
  | 'Rumah Tangga'
  | 'Produktivitas'
  | 'Tips Harian';

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  highlight?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  excerpt: string;
  publishedAt: string;
  publishedIso: string;
  readingMinutes: number;
  tags: BlogTag[];
  coverImage: string;
  coverAlt: string;
  intro: string[];
  sections: BlogArticleSection[];
  closing: string;
  relatedAppSlug?: string;
  relatedAppLabel?: string;
}
