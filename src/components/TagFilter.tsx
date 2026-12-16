'use client';

import { useState, useMemo } from 'react';
import { TagInfo } from '@/types/blog';
import { cn } from '@/lib/utils';

interface TagFilterProps {
  tags: TagInfo[];
  totalCount?: number;
  selectedTag?: string | null;
  onTagSelect?: (tag: string | null) => void;
  variant?: 'default' | 'cloud';
}

export default function TagFilter({
  tags,
  totalCount,
  selectedTag,
  onTagSelect,
  variant = 'default'
}: TagFilterProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTags = useMemo(() => {
    if (!searchQuery) return tags;
    return tags.filter((tag) =>
      tag.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [tags, searchQuery]);

  const handleTagClick = (tagName: string | null) => {
    onTagSelect?.(tagName);
  };

  if (variant === 'cloud') {
    return (
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleTagClick(null)}
          className={cn(
            'tag transition-all duration-200',
            selectedTag === null && 'tag-active'
          )}
        >
          All
        </button>
        {filteredTags.map((tag) => (
          <button
            key={tag.name}
            onClick={() => handleTagClick(tag.name)}
            className={cn(
              'tag transition-all duration-200',
              selectedTag === tag.name && 'tag-active'
            )}
          >
            {tag.name}
            <span className="ml-1 text-xs opacity-60">({tag.count})</span>
          </button>
        ))}
      </div>
    );
  }

  // Default list variant
  return (
    <div className="space-y-4">
      {/* Search */}
      {tags.length > 5 && (
        <div className="relative">
          <input
            type="text"
            placeholder="Search tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field text-sm"
            aria-label="Search tags"
          />
        </div>
      )}

      {/* Tag list */}
      <div className="flex flex-col gap-1">
        <button
          onClick={() => handleTagClick(null)}
          className={cn(
            'nb-filter',
            selectedTag === null
              ? 'is-on'
              : ''
          )}
        >
          <span>All Posts</span>
          <span className="nb-filter__n">
            {totalCount ?? tags.reduce((acc, tag) => acc + tag.count, 0)}
          </span>
        </button>

        {filteredTags.map((tag) => (
          <button
            key={tag.name}
            onClick={() => handleTagClick(tag.name)}
            className={cn(
              'nb-filter',
              selectedTag === tag.name
                ? 'is-on'
                : ''
            )}
          >
            <span>{tag.name}</span>
            <span className="nb-filter__n">{tag.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
