import { getAllPosts } from '@/lib/posts';
import SearchContent from '@/components/SearchContent';
import SearchBar from '@/components/SearchBar';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Search the journal | Ann Naser Nabil',
  description: "Search Ann Naser Nabil's journal: notes on automation, DevOps and the tools I work with.",
  path: '/search/',
});

export default async function SearchPage() {
  const allPosts = getAllPosts();

  // The heading is server-rendered, so the raw HTML has exactly one H1;
  // only the results (which read ?q=) wait for the client.
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mb-12">
          <h1 className="nb-title mb-4">
            Search
          </h1>
          <p className="nb-lede mb-8">
            Find articles, tutorials, and insights across our blog.
          </p>

          <SearchBar variant="inline" placeholder="Search articles..." />
        </div>

        <SearchContent allPosts={allPosts} />
      </div>
    </div>
  );
}
