import Link from 'next/link';
import { TagInfo } from '@/types/blog';

// The die rack (family 3.3): every tag a stamp, sized by how many posts carry it.
// 1 post = 32px, 2–3 = 40px, 4–6 = 48px, 7+ = 56px. Sorted by count, then name (getAllTags order).
export const dieSize = (count: number) => (count >= 7 ? 4 : count >= 4 ? 3 : count >= 2 ? 2 : 1);

interface DieRackProps {
  tags: TagInfo[];
  limit?: number;
  className?: string;
  label?: string;
}

export default function DieRack({ tags, limit, className = '', label = 'Tags by post count' }: DieRackProps) {
  const shown = typeof limit === 'number' ? tags.slice(0, limit) : tags;
  return (
    <ul className={`nb-rack ${className}`} aria-label={label}>
      {shown.map((tag) => (
        <li key={tag.name} className="flex">
          <Link
            href={`/tags/${tag.name}`}
            className={`gs-stamp gs-stamp--wide nb-die nb-die--${dieSize(tag.count)}`}
            aria-label={`${tag.name}, ${tag.count} ${tag.count === 1 ? 'post' : 'posts'}`}
          >
            {tag.name}
            <span className="nb-die__n" aria-hidden="true">·{tag.count}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
