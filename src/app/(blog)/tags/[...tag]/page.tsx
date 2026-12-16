import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllTags, getPostsByTag } from '@/lib/posts';
import PostList from '@/components/PostList';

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
  return {
    title: `${name} posts`,
    description: `Posts tagged ${name}.`,
  };
}

export default function TagPage({ params }: TagPageProps) {
  const name = tagName(params);
  const posts = getPostsByTag(name);
  if (posts.length === 0) notFound();

  return (
    <div className="min-h-screen">
      <section className="border-b border-surface-border">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <p className="gs-kicker mb-4">
            <Link href="/tags" className="gs-link">The die rack</Link>
            <span aria-hidden="true"> · </span>tag
          </p>
          <h1 className="gs-stamp gs-stamp--wide gs-die gs-die--title">{name}</h1>
          <p className="gs-kicker mt-4">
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
