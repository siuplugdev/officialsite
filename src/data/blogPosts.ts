import type { BlogPost, BlogTag } from './blogTypes';
import { BLOG_POSTS_BATCH_1 } from './blogPostsBatch1';
import { BLOG_POSTS_BATCH_2 } from './blogPostsBatch2';
import { BLOG_POSTS_BATCH_3 } from './blogPostsBatch3';
import { BLOG_POSTS_BATCH_4 } from './blogPostsBatch4';

export type { BlogArticleSection, BlogPost, BlogTag } from './blogTypes';

export const BLOG_POSTS: BlogPost[] = [
  ...BLOG_POSTS_BATCH_1,
  ...BLOG_POSTS_BATCH_2,
  ...BLOG_POSTS_BATCH_3,
  ...BLOG_POSTS_BATCH_4,
];

export const BLOG_TAGS: BlogTag[] = [
  'Teknologi',
  'Aplikasi',
  'UMKM',
  'Keuangan',
  'Komunitas',
  'Desain Web',
  'Pendidikan',
  'Lingkungan',
  'Kesehatan',
  'Rumah Tangga',
  'Produktivitas',
  'Tips Harian',
];

export function getBlogPostBySlug(slug: string | null | undefined): BlogPost {
  if (slug) {
    const normalized = slug.trim().toLowerCase();
    const found = BLOG_POSTS.find((post) => post.slug.toLowerCase() === normalized);
    if (found) return found;
  }
  return BLOG_POSTS[0];
}

export function getRelatedBlogPosts(currentPost: BlogPost, limit = 3): BlogPost[] {
  const scored = BLOG_POSTS.filter((p) => p.slug !== currentPost.slug).map((post) => {
    const sharedTags = post.tags.filter((tag) => currentPost.tags.includes(tag)).length;
    return { post, sharedTags };
  });
  scored.sort((a, b) => b.sharedTags - a.sharedTags);
  return scored.slice(0, limit).map((item) => item.post);
}
