import { getAllTags } from '@/lib/posts';
import DieRack from '@/components/DieRack';

export const metadata = {
  title: 'The die rack',
  description: 'Explore posts organized by topic. Find content that matches your interests.',
};

export default async function TagsPage() {
  const tags = getAllTags();
  const posts = tags.reduce((n, t) => Math.max(n, t.count), 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b border-surface-border">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <p className="nb-kicker mb-4">
              {tags.length} tags
            </p>
            <h1 className="nb-title mb-4">
              The die rack
            </h1>
            <p className="nb-lede">
              Explore posts organized by topic. Find content that matches your interests.
            </p>
          </div>
        </div>
      </section>

      {/* The rack */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {tags.length === 0 ? (
            <p className="text-text-secondary text-lg text-center py-16">No tags available yet.</p>
          ) : (
            <>
              <DieRack tags={tags} />
              <ul className="nb-rack-key mt-4" aria-label="Stamp sizes">
                <li><span className="gs-stamp gs-stamp--wide nb-die nb-die--1" aria-hidden="true">1</span> post</li>
                <li><span className="gs-stamp gs-stamp--wide nb-die nb-die--2" aria-hidden="true">2–3</span> posts</li>
                <li><span className="gs-stamp gs-stamp--wide nb-die nb-die--3" aria-hidden="true">4–6</span> posts</li>
                {posts >= 7 && <li><span className="gs-stamp gs-stamp--wide nb-die nb-die--4" aria-hidden="true">7+</span> posts</li>}
              </ul>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
