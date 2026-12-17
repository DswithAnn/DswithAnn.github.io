import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllTags, getPostsByTag } from '@/lib/posts';
import PostList from '@/components/PostList';
import JsonLd from '@/components/JsonLd';
import { abs, breadcrumbs, pageMeta, postPath, tagPath, WEBSITE_ID } from '@/lib/seo';

interface TagPageProps {
  params: { tag: string[] };
}

// A catch-all, because `CI/CD` is the two-segment path /tags/CI/CD/.
export function generateStaticParams() {
  return getAllTags().map((t) => ({ tag: t.name.split('/') }));
}

export const dynamicParams = false;

function tagName(params: TagPageProps['params']) {
  return params.tag.map(decodeURIComponent).join('/');
}

export function generateMetadata({ params }: TagPageProps) {
  const name = tagName(params);
  const n = getPostsByTag(name).length;
  return pageMeta({
    title: `${name} posts | Ann Naser Nabil`,
    description: `${n} ${n === 1 ? 'post' : 'posts'} tagged ${name} in Ann Naser Nabil's journal: notes on automation, DevOps and the tools I work with.`,
    path: tagPath(name),
  });
}

export default function TagPage({ params }: TagPageProps) {
  const name = tagName(params);
  const posts = getPostsByTag(name);
  if (posts.length === 0) notFound();

  const ld = {
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': abs(tagPath(name)),
        url: abs(tagPath(name)),
        name: `${name} posts`,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(postPath(p.slug)), name: p.title })),
        },
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'The die rack', path: '/tags/' },
        { name, path: tagPath(name) },
      ]),
    ],
  };

  return (
    <div className="min-h-screen">
      <JsonLd data={ld} />
      <section className="border-b border-surface-border">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <p className="nb-kicker mb-4">
            <Link href="/tags" className="gs-link">The die rack</Link>
            <span aria-hidden="true"> · </span>tag
          </p>
          <h1 className="gs-stamp gs-stamp--wide nb-die nb-die--title">{name}</h1>
          <p className="nb-kicker mt-4">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'}
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <PostList posts={posts} />
        </div>
      </section>
    </div>
  );
}
