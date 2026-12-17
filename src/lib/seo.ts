import type { Metadata } from 'next';

// One place for what crawlers and AI assistants read: canonicals, share images, titles, JSON-LD ids.
export const SITE_URL = 'https://nabil.iam.bd';
export const SITE_NAME = 'Ann Naser Nabil';
export const PERSON_ID = 'https://glyphsmith.dev/#person';
export const ORG_ID = 'https://glyphsmith.dev/#org';
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const BLOG_ID = `${SITE_URL}/blog/#blog`;

const TITLE_MAX = 62;
const DESC_MAX = 160;

export interface ShareImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

// The family plate for every page that has no cover of its own.
export const SITE_IMAGE: ShareImage = {
  url: `${SITE_URL}/images/og/journal.png`,
  width: 1200,
  height: 630,
  alt: 'Ann Naser Nabil · The journal · nabil.iam.bd',
};

export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`);

export const postPath = (slug: string) => `/blog/${encodeURIComponent(slug)}/`;
// Nested tags keep their slashes (CI/CD is /tags/CI/CD/), exactly as in the sitemap.
export const tagPath = (name: string) => `/tags/${name.split('/').map(encodeURIComponent).join('/')}/`;

/** "Title | Ann Naser Nabil", or "Title | Nabil", or the bare title: the longest that fits. */
export function fitTitle(title: string): string {
  for (const t of [`${title} | ${SITE_NAME}`, `${title} | Nabil`]) if (t.length <= TITLE_MAX) return t;
  return title;
}

/** Meta descriptions only: cut at a sentence end if one fits, else at a word, with an ellipsis. */
export function fitDescription(text: string, max = DESC_MAX): string {
  const s = text.replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const head = s.slice(0, max - 1);
  const end = Math.max(head.lastIndexOf('. '), head.lastIndexOf('? '), head.lastIndexOf('! '));
  if (end >= 60) return head.slice(0, end + 1);
  return head.slice(0, head.lastIndexOf(' ')).replace(/[\s,;:|.-]+$/, '') + '…';
}

interface PageMetaInput {
  title: string; // the full <title>, used as-is
  description: string;
  path: string; // trailing slash, as in the sitemap
  image?: ShareImage;
  type?: 'website' | 'article' | 'profile';
  article?: { publishedTime: string; modifiedTime?: string; tags: string[]; authors: string[] };
}

export function pageMeta({ title, description, path, image = SITE_IMAGE, type = 'website', article }: PageMetaInput): Metadata {
  const desc = fitDescription(description);
  const url = abs(path);
  return {
    title: { absolute: title },
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: 'en_US',
      siteName: SITE_NAME,
      url,
      title,
      description: desc,
      images: [{ url: image.url, width: image.width, height: image.height, alt: image.alt }],
      ...(article
        ? {
            publishedTime: article.publishedTime,
            ...(article.modifiedTime ? { modifiedTime: article.modifiedTime } : {}),
            tags: article.tags,
            authors: article.authors,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: '@ann_naser',
      creator: '@ann_naser',
      title,
      description: desc,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so it can't close the tag. */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}
