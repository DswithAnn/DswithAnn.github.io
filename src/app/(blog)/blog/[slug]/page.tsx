import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/posts';
import { markdownToHtml } from '@/lib/markdown';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft, Share2 } from 'lucide-react';
import PostCard, { TagStamp } from '@/components/PostCard';
import { ChapterHandoff } from '@/components/Family';
import JsonLd from '@/components/JsonLd';
import type { Metadata } from 'next';
import { abs, breadcrumbs, fitDescription, fitTitle, ORG_ID, pageMeta, PERSON_ID, postPath, SITE_IMAGE, SITE_NAME, BLOG_ID } from '@/lib/seo';

// Get basePath from environment or default (empty for root deployment)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Helper function to prepend basePath to image paths
function getImagePath(imagePath: string | undefined): string | undefined {
  if (!imagePath) return undefined;
  // If basePath is empty or imagePath already starts with basePath, return as-is
  if (!basePath || imagePath.startsWith(basePath)) return imagePath;
  // Otherwise prepend basePath
  return `${basePath}${imagePath}`;
}

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return pageMeta({
    title: fitTitle(post.title),
    description: post.excerpt,
    path: postPath(post.slug),
    image: postImage(post),
    type: 'article',
    article: {
      publishedTime: post.date,
      modifiedTime: post.updated,
      tags: post.tags,
      authors: [post.author || SITE_NAME],
    },
  });
}

// The engraved cover plate (1200x630) is the share image; posts without one fall back to the site plate.
function postImage(post: { coverImage?: string; title: string }) {
  return post.coverImage ? { url: abs(post.coverImage), width: 1200, height: 630, alt: post.title } : SITE_IMAGE;
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const html = await markdownToHtml(post.content);
  const relatedPosts = getRelatedPosts(slug, 3);
  const imagePath = getImagePath(post.coverImage);
  const url = abs(postPath(post.slug));
  const image = postImage(post);

  // Facts from the frontmatter only.
  const ld = {
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: fitDescription(post.excerpt),
        datePublished: post.date,
        ...(post.updated ? { dateModified: post.updated } : {}),
        image: { '@type': 'ImageObject', url: image.url, width: image.width, height: image.height },
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        url,
        isPartOf: { '@id': BLOG_ID },
        keywords: post.tags.join(', '),
        articleSection: post.tags[0],
        inLanguage: 'en',
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog/' },
        { name: post.title, path: postPath(post.slug) },
      ]),
    ],
  };

  return (
    <>
    <JsonLd data={ld} />
    <article className="min-h-screen">
      {/* Back link */}
      <div className="container mx-auto px-4 pt-8">
        <Link href="/blog" className="nb-more mb-4" style={{ color: 'var(--text-tertiary)' }}>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Blog
        </Link>
      </div>

      {/* Hero */}
      <header className="container mx-auto px-4 mb-10">
        <div className="nb-reading">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => <TagStamp key={tag} tag={tag} />)}
          </div>

          {/* Title */}
          <h1 className="nb-title mb-6 text-balance" style={{ fontSize: 'clamp(2rem, 1.3rem + 2.4vw, 3rem)', lineHeight: 1.1 }}>
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-lg md:text-xl text-text-secondary mb-8 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Meta */}
          <div className="nb-meta flex flex-wrap items-center gap-x-6 gap-y-2 pb-6 border-b border-surface-border">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" aria-hidden="true" />
              {post.readingTime} min read
            </span>
            {post.author && <span>{post.author}</span>}

            {/* Share */}
            <button className="ml-auto flex items-center gap-2 min-h-[44px] hover:text-text-primary transition-colors">
              <Share2 className="w-4 h-4" aria-hidden="true" />
              Share
            </button>
          </div>

          {/* Cover image, full column width */}
          {imagePath && (
            <div className="mt-8 border border-surface-border">
              <img src={imagePath} alt={post.title} className="block w-full h-auto" />
            </div>
          )}
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 pb-16">
        <div className="nb-reading">
          <div className="prose nb-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-background-secondary border-t border-surface-border py-16" aria-labelledby="related">
          <div className="container mx-auto px-4">
            <h2 id="related" className="nb-h2 mb-8">
              Related Posts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>

    {/* Chapter handoff after the article */}
    <ChapterHandoff />
    </>
  );
}
