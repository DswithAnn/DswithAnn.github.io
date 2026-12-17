import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Privacy Policy | Ann Naser Nabil',
  description: 'What this blog stores about you: nothing.',
  path: '/privacy/',
});

export default function PrivacyPage() {
  return (
    <article className="container mx-auto px-4 py-12 md:py-16">
      <div className="nb-reading">
        <p className="nb-kicker mb-4">Legal</p>
        <h1 className="nb-title mb-8">Privacy Policy</h1>
        <div className="prose nb-prose">
          <p>
            This site is a static blog. It sets no cookies and runs no analytics of its own. If you subscribe to the
            newsletter, your email address is used only to send new posts, and you can ask me to remove it at{' '}
            <a href="mailto:ann.n.nabil@gmail.com">ann.n.nabil@gmail.com</a>.
          </p>
          <p>The newsletter form is not active yet; nothing you type into it is stored.</p>
        </div>
      </div>
    </article>
  );
}
