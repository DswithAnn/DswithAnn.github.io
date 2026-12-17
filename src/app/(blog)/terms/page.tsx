import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Terms of Service | Ann Naser Nabil',
  description: 'How you can use the writing and code on this blog.',
  path: '/terms/',
});

export default function TermsPage() {
  return (
    <article className="container mx-auto px-4 py-12 md:py-16">
      <div className="nb-reading">
        <p className="nb-kicker mb-4">Legal</p>
        <h1 className="nb-title mb-8">Terms of Service</h1>
        <div className="prose nb-prose">
          <p>
            The writing on this site is mine unless a post says otherwise. You&apos;re welcome to quote it with a link
            back. Code snippets are free to use. Links to other sites are there for reference; I don&apos;t control
            their content.
          </p>
        </div>
      </div>
    </article>
  );
}
