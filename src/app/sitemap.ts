import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';

export const dynamic = 'force-static';

const SITE_URL = 'https://nabil.iam.bd';

// Per-tag pages (/tags/<tag>/) are not statically exported, so only the
// tags index is listed.
const STATIC_PAGES = ['/', '/blog/', '/tags/', '/about/', '/search/'];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = STATIC_PAGES.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  const posts: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}/`,
    lastModified: new Date(post.updated || post.date),
  }));

  return [...pages, ...posts];
}
