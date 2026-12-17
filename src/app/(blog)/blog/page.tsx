import { getAllPosts, getAllTags } from '@/lib/posts';
import BlogContent from '@/components/BlogContent';
import SearchBar from '@/components/SearchBar';
import { Suspense } from 'react';
import JsonLd from '@/components/JsonLd';
import { abs, BLOG_ID, breadcrumbs, fitDescription, ORG_ID, pageMeta, PERSON_ID, postPath, SITE_URL, WEBSITE_ID } from '@/lib/seo';

const DESCRIPTION = "Every post in Ann Naser Nabil's workshop journal: notes on automation, DevOps and the tools I work with.";

export const metadata = pageMeta({
  title: 'The journal: every post | Ann Naser Nabil',
  description: DESCRIPTION,
  path: '/blog/',
});

export default async function BlogPage() {
  const allPosts = getAllPosts();
  const tags = getAllTags();

  const ld = {
    '@graph': [
      {
        '@type': 'Blog',
        '@id': BLOG_ID,
        url: `${SITE_URL}/blog/`,
        name: 'The journal',
        description: DESCRIPTION,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORG_ID },
        blogPost: allPosts.map((post) => ({
          '@type': 'BlogPosting',
          '@id': `${abs(postPath(post.slug))}#article`,
          url: abs(postPath(post.slug)),
          headline: post.title,
          description: fitDescription(post.excerpt),
          datePublished: post.date,
          ...(post.updated ? { dateModified: post.updated } : {}),
          ...(post.coverImage ? { image: abs(post.coverImage) } : {}),
          author: { '@id': PERSON_ID },
          keywords: post.tags.join(', '),
        })),
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog/' },
      ]),
    ],
  };

  return (
    <div className="min-h-screen">
      <JsonLd data={ld} />
      {/* Header */}
      <section className="border-b border-surface-border">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <h1 className="nb-title mb-4">
              Blog
            </h1>
            <p className="nb-lede mb-8">
              Explore our collection of articles, tutorials, and insights on technology and development.
            </p>

            {/* Search */}
            <Suspense fallback={<div className="h-11 bg-surface" />}>
              <SearchBar variant="inline" placeholder="Search articles..." />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <BlogContent allPosts={allPosts} tags={tags} />
        </div>
      </section>
    </div>
  );
}
