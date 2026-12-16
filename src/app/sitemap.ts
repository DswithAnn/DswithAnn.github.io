import type { MetadataRoute } from 'next';
import { getAllPosts, getAllTags } from '@/lib/posts';

export const dynamic = 'force-static';

const SITE_URL = 'https://nabil.iam.bd';

const STATIC_PAGES = ['/', '/blog/', '/tags/', '/about/', '/search/', '/privacy/', '/terms/'];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = STATIC_PAGES.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  const posts: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}/`,
    lastModified: new Date(post.updated || post.date),
  }));

  // one page per tag, exported by tags/[...tag] (nested tags keep their slashes)
  const tags: MetadataRoute.Sitemap = getAllTags().map((t) => ({
    url: `${SITE_URL}/tags/${t.name.split('/').map(encodeURIComponent).join('/')}/`,
  }));

  return [...pages, ...posts, ...tags];
}
