import Link from 'next/link';
import { ArrowRight, Zap, Code, Lightbulb, Users, Mail, Github, Twitter, Linkedin } from 'lucide-react';
import { getFeaturedPosts, getRecentPosts, getAllTags } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import PostList from '@/components/PostList';
import DieRack from '@/components/DieRack';
import { ChapterHandoff, Opening } from '@/components/Family';
import NewsletterForm from '@/components/NewsletterForm';
import JsonLd from '@/components/JsonLd';
import { BLOG_ID, ORG_ID, pageMeta, PERSON_ID, SITE_IMAGE, SITE_NAME, SITE_URL, WEBSITE_ID } from '@/lib/seo';

const DESCRIPTION = 'The workshop journal of Ann Naser Nabil: notes on automation, DevOps and the tools I work with.';

export const metadata = pageMeta({
  title: 'Ann Naser Nabil | The journal: automation, DevOps and tools',
  description: DESCRIPTION,
  path: '/',
});

const HOME_LD = {
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: 'The journal · nabil.iam.bd',
      description: DESCRIPTION,
      inLanguage: 'en',
      author: { '@id': PERSON_ID },
      publisher: { '@id': ORG_ID },
      hasPart: { '@id': BLOG_ID },
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/search/?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: 'Ann Naser Nabil · The journal',
      description: DESCRIPTION,
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': PERSON_ID },
      about: { '@id': PERSON_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: SITE_IMAGE.url, width: SITE_IMAGE.width, height: SITE_IMAGE.height },
      inLanguage: 'en',
    },
  ],
};

export default async function HomePage() {
  const featuredPosts = getFeaturedPosts(3);
  const recentPosts = getRecentPosts(6);
  const tags = getAllTags();

  return (
    <div className="min-h-screen">
      <JsonLd data={HOME_LD} />
      {/* Hero Section - Personal Branding Focus */}
      <section className="nb-hero border-b border-surface-border">
        <div className="container mx-auto px-4 pt-16 pb-16 md:pt-24 md:pb-24">
          <div className="max-w-4xl">
            {/* Badge */}
            <span className="gs-pill is-forged">Researcher and AI systems builder · notes on automation, DevOps and tools</span>

            {/* Chapter VI opening line (family N.2) */}
            <div className="mt-6 mb-8">
              <Opening />
            </div>

            {/* Main Headline */}
            <h1 className="nb-title mb-6">
              Hi, I&apos;m{' '}
              <span className="text-accent">Ann Naser Nabil</span>
            </h1>

            {/* Tagline */}
            <p className="text-lg md:text-xl text-text-primary mb-6 max-w-2xl text-balance leading-relaxed">
              Exploring the intersection of automation, software architecture, and emerging technologies.
              Sharing insights to help you build smarter systems.
            </p>

            {/* Description */}
            <p className="nb-lede mb-10 text-balance">
              Welcome to my personal blog where I dive deep into automation strategies,
              development best practices, and the future of technology.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/blog" className="btn-primary">
                Explore Blog
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="#services" className="btn-secondary">
                What I Do
              </Link>
              <Link href="#connect" className="btn-ghost">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About / Expertise Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="nb-h2 mb-4">
              About Me
            </h2>
            <p className="text-text-secondary text-lg text-balance">
              Passionate about building efficient systems and sharing knowledge with the developer community.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Expertise Card 1 */}
            <div className="gs-plate p-6">
              <Zap className="w-6 h-6 text-accent flex-shrink-0 mb-4" aria-hidden="true" strokeWidth={1.5} />
              <h3 className="nb-h3 mb-2">
                Automation & DevOps
              </h3>
              <p className="text-text-secondary">
                Building streamlined workflows, CI/CD pipelines, and automated systems that save time and reduce errors.
              </p>
            </div>

            {/* Expertise Card 2 */}
            <div className="gs-plate p-6">
              <Code className="w-6 h-6 text-accent flex-shrink-0 mb-4" aria-hidden="true" strokeWidth={1.5} />
              <h3 className="nb-h3 mb-2">
                Software Development
              </h3>
              <p className="text-text-secondary">
                Full-stack development with modern technologies, clean architecture, and scalable design patterns.
              </p>
            </div>

            {/* Expertise Card 3 */}
            <div className="gs-plate p-6">
              <Lightbulb className="w-6 h-6 text-accent flex-shrink-0 mb-4" aria-hidden="true" strokeWidth={1.5} />
              <h3 className="nb-h3 mb-2">
                Tech Insights
              </h3>
              <p className="text-text-secondary">
                Exploring emerging technologies, AI/ML trends, and their practical applications in real-world scenarios.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      {featuredPosts.length > 0 && (
        <section className="py-16 md:py-24 border-y border-surface-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="nb-h2 mb-2">
                  Featured Articles
                </h2>
                <p className="text-text-secondary">
                  Handpicked content showcasing deep dives and comprehensive guides
                </p>
              </div>
              <Link href="/blog?featured=true" className="nb-more">
                View all
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <PostList posts={featuredPosts} variant="featured" />
          </div>
        </section>
      )}

      {/* Services / What I Offer Section */}
      <section id="services" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="nb-h2 mb-4">
              What I Offer
            </h2>
            <p className="text-text-secondary text-lg">
              Beyond writing, I collaborate with teams and individuals to drive technical excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Service 1 */}
            <div className="gs-plate p-6 md:p-8">
              <div className="flex items-start gap-4">
                <Users className="w-6 h-6 text-accent flex-shrink-0 mb-4" aria-hidden="true" strokeWidth={1.5} />
                <div>
                  <h3 className="nb-h3 mb-2">
                    Technical Consulting
                  </h3>
                  <p className="text-text-secondary mb-4">
                    Helping teams design scalable architectures, optimize workflows, and implement automation strategies that deliver results.
                  </p>
                  <Link href="/about" className="nb-more">
                    Learn more
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Service 2 */}
            <div className="gs-plate p-6 md:p-8">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-accent flex-shrink-0 mb-4" aria-hidden="true" strokeWidth={1.5} />
                <div>
                  <h3 className="nb-h3 mb-2">
                    Speaking & Workshops
                  </h3>
                  <p className="text-text-secondary mb-4">
                    Engaging talks and hands-on workshops on automation, DevOps, and modern development practices.
                  </p>
                  <Link href="/about" className="nb-more nb-more--warm">
                    Learn more
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Service 3 */}
            <div className="gs-plate p-6 md:p-8">
              <div className="flex items-start gap-4">
                <Code className="w-6 h-6 text-accent flex-shrink-0 mb-4" aria-hidden="true" strokeWidth={1.5} />
                <div>
                  <h3 className="nb-h3 mb-2">
                    Content Creation
                  </h3>
                  <p className="text-text-secondary mb-4">
                    Technical writing, tutorials, and documentation that makes complex topics accessible and actionable.
                  </p>
                  <Link href="/blog" className="nb-more">
                    View articles
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Service 4 */}
            <div className="gs-plate p-6 md:p-8">
              <div className="flex items-start gap-4">
                <Zap className="w-6 h-6 text-accent flex-shrink-0 mb-4" aria-hidden="true" strokeWidth={1.5} />
                <div>
                  <h3 className="nb-h3 mb-2">
                    Collaboration
                  </h3>
                  <p className="text-text-secondary mb-4">
                    Open to partnerships, guest posts, and collaborative projects that push the boundaries of technology.
                  </p>
                  <Link href="#connect" className="nb-more nb-more--warm">
                    Get in touch
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tags Section: a one-row preview of the die rack */}
      {tags.length > 0 && (
        <section className="py-16 md:py-24 border-y border-surface-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="nb-h2 mb-2">
                  Browse by Topic
                </h2>
                <p className="text-text-secondary">
                  Explore content organized by technology and subject area
                </p>
              </div>
              <Link href="/tags" className="nb-more">
                All tags
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <DieRack tags={tags} limit={12} className="nb-rack--row" label="Top tags by post count" />
          </div>
        </section>
      )}

      {/* Recent Posts Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="nb-h2 mb-2">
                Recent Articles
              </h2>
              <p className="text-text-secondary">
                Latest insights and tutorials from the blog
              </p>
            </div>
            <Link href="/blog" className="nb-more">
              View all
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <PostList posts={recentPosts} />
        </div>
      </section>

      {/* Connect / Social Proof Section */}
      <section id="connect" className="py-16 md:py-24 bg-background-secondary border-t border-surface-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="nb-h2 mb-4">
              Let&apos;s Connect
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
              Interested in collaborating, speaking opportunities, or just want to say hello?
              I&apos;d love to hear from you.
            </p>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-3 mb-8">
              {[
                { href: 'https://github.com/nabil0x', label: 'GitHub', Icon: Github },
                { href: 'https://x.com/ann_naser', label: 'Twitter', Icon: Twitter },
                { href: 'https://linkedin.com/in/ann-naser-nabil', label: 'LinkedIn', Icon: Linkedin },
              ].map(({ href, label, Icon }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="gs-plate nb-social" aria-label={label}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
              <Link href="/feed.xml" className="gs-plate nb-social" aria-label="RSS Feed">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>

            {/* Newsletter CTA */}
            <div className="max-w-md mx-auto">
              <p className="text-text-tertiary text-sm mb-4">
                Subscribe to get notified about new posts and exclusive content.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 border-t border-surface-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="nb-h2 mb-4">
            Ready to dive deeper?
          </h2>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto">
            Explore the complete collection of articles, tutorials, and guides on automation and technology.
          </p>
          <Link href="/blog" className="btn-primary">
            View All Posts
          </Link>
        </div>
      </section>

      {/* Chapter handoff: V ← here → VII */}
      <ChapterHandoff />
    </div>
  );
}
