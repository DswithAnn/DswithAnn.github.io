'use client';

import { useSearchParams } from 'next/navigation';
import { PostMeta } from '@/types/blog';
import PostList from './PostList';
import { Suspense, useMemo } from 'react';

interface SearchContentProps {
    allPosts: PostMeta[];
}

function SearchContentInner({ allPosts }: SearchContentProps) {
    const searchParams = useSearchParams();
    const query = searchParams.get('q') || '';

    const results = useMemo(() => {
        if (!query) return [];

        const searchTerms = query.toLowerCase().split(' ').filter(Boolean);

        return allPosts
            .map((post) => {
                const titleLower = post.title.toLowerCase();
                const excerptLower = post.excerpt.toLowerCase();
                const tagsLower = post.tags.join(' ').toLowerCase();

                let score = 0;
                searchTerms.forEach((term) => {
                    if (titleLower.includes(term)) score += 3;
                    if (excerptLower.includes(term)) score += 2;
                    if (tagsLower.includes(term)) score += 1;
                });

                return { ...post, score };
            })
            .filter((post) => post.score > 0)
            .sort((a, b) => b.score - a.score);
    }, [allPosts, query]);

    return (
            <div className="py-8">
                {query && (
                    <div className="mb-8">
                        <p className="nb-meta">
                            {results.length > 0
                                ? `Found ${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`
                                : `No results found for "${query}"`
                            }
                        </p>
                    </div>
                )}

                {!query ? (
                    <div className="text-center py-16">
                        <p className="text-text-secondary text-lg">
                            Enter a search term to find relevant articles.
                        </p>
                    </div>
                ) : (
                    <PostList
                        posts={results}
                        emptyMessage="No posts match your search. Try different keywords."
                    />
                )}
            </div>
    );
}

export default function SearchContent(props: SearchContentProps) {
    return (
        <Suspense
            fallback={
                <div className="py-8">
                    <div className="text-center py-16">
                        <p className="text-text-secondary text-lg">
                            Enter a search term to find relevant articles.
                        </p>
                    </div>
                </div>
            }
        >
            <SearchContentInner {...props} />
        </Suspense>
    );
}
