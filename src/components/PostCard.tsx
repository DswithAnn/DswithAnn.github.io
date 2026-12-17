'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PostMeta } from '@/types/blog';
import { formatDate, cn } from '@/lib/utils';

interface PostCardProps {
  post: PostMeta;
  variant?: 'default' | 'featured' | 'compact';
}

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

/** A tag struck as a stamp; links to its page on the die rack. */
export function TagStamp({ tag, className }: { tag: string; className?: string }) {
  return (
    <Link href={`/tags/${tag}`} className={cn('gs-stamp gs-stamp--wide nb-die', className)}>
      {tag}
    </Link>
  );
}

/** The cover image; if it is missing or fails to load, the title is set on the plate instead (no third-party placeholder). */
function Cover({ src, title, lazy }: { src?: string; title: string; lazy?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <span className="flex h-full items-center justify-center p-6 text-center nb-h3 line-clamp-3" style={{ color: 'var(--text-tertiary)' }}>
        {title}
      </span>
    );
  }
  return <img src={src} alt="" loading={lazy ? 'lazy' : undefined} onError={() => setFailed(true)} />;
}

function Meta({ date, readingTime }: { date: string; readingTime: number }) {
  return (
    <p className="nb-meta flex flex-wrap items-center gap-x-3 gap-y-1">
      <time dateTime={date}>{formatDate(date)}</time>
      <span aria-hidden="true">·</span>
      <span>{readingTime} min read</span>
    </p>
  );
}

export default function PostCard({ post, variant = 'default' }: PostCardProps) {
  const { slug, title, date, tags, excerpt, coverImage, readingTime } = post;
  const imagePath = getImagePath(coverImage);

  if (variant === 'featured') {
    return (
      <article className="gs-plate nb-card nb-card--feature">
        {imagePath && (
          <Link href={`/blog/${slug}`} className="nb-card__cover md:w-1/2 md:border-b-0 md:border-r" tabIndex={-1} aria-hidden="true">
            <Cover src={imagePath} title={title} />
          </Link>
        )}
        <div className="flex flex-col gap-4 p-6 md:p-8 md:w-1/2">
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag) => <TagStamp key={tag} tag={tag} />)}
          </div>
          <h2 className="nb-card__title nb-h2">
            <Link href={`/blog/${slug}`}>{title}</Link>
          </h2>
          <p className="text-text-secondary line-clamp-3">{excerpt}</p>
          <div className="mt-auto flex items-center justify-between gap-4">
            <Meta date={date} readingTime={readingTime} />
            <Link href={`/blog/${slug}`} className="nb-more">
              Read more <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="gs-plate nb-card p-4 gap-2">
        <h3 className="nb-card__title nb-h3 line-clamp-2">
          <Link href={`/blog/${slug}`}>{title}</Link>
        </h3>
        <Meta date={date} readingTime={readingTime} />
      </article>
    );
  }

  // Default variant
  return (
    <article className="gs-plate nb-card">
      <Link href={`/blog/${slug}`} className="nb-card__cover" tabIndex={-1} aria-hidden="true">
        <Cover src={imagePath} title={title} lazy />
      </Link>

      <div className="flex flex-col flex-grow gap-3 p-5">
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 3).map((tag) => <TagStamp key={tag} tag={tag} />)}
        </div>

        <h3 className="nb-card__title nb-h3 line-clamp-2">
          <Link href={`/blog/${slug}`}>{title}</Link>
        </h3>

        <p className="nb-small line-clamp-3 flex-grow">{excerpt}</p>

        <div className="flex items-center justify-between pt-3 mt-1" style={{ borderTop: '1px solid var(--surface-border)' }}>
          <Meta date={date} readingTime={readingTime} />
          <Link
            href={`/blog/${slug}`}
            className="nb-more"
            aria-label={`Read more about ${title}`}
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
