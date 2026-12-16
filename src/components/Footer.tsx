import Link from 'next/link';
import { Github, Twitter, Linkedin, Rss } from 'lucide-react';
import NewsletterForm from './NewsletterForm';
import { Glyph, StoryMap } from './Family';

// The hallmark footer (family 1.3d): hub row, the site's own rows, the story map, legend and legal line.
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="gs-foot">
      <div className="gs-foot__in">
        <a className="gs-foot__hub" href="https://glyphsmith.dev/" rel="me">
          <Glyph />
          <span>
            <span className="gs-foot__kicker">Part of the Glyphsmith family</span>
            <span className="gs-foot__hubline">
              glyphsmith.dev — the research and engineering practice{' '}
              <span className="gs-foot__arrow" aria-hidden="true">→</span>
            </span>
          </span>
        </a>

        <div className="nb-foot-cols">
          {/* Brand */}
          <div>
            <p className="max-w-md mb-4" style={{ color: 'var(--gs-fg-2)' }}>
              Automation expert and technology thought leader.
              Sharing insights, tutorials, and best practices on automation and software development.
            </p>
            <div className="nb-foot-social">
              <a href="https://github.com/AnnNaserNabil" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://x.com/ann_naser" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/ann-naser-nabil" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://glyphsmith.dev/"
                target="_blank"
                rel="me noopener"
                aria-label="Glyphsmith"
                title="Glyphsmith — my research & engineering practice"
              >
                <svg viewBox="-42 0 210 210" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d="M0 63L84 147L63 168L42 147L42 115.5L36.75 110.25L0 147L63 210L126 147L42 63L63 42L84 63L84 94.5L89.25 99.75L126 63L63 0Z" /></svg>
              </a>
              <Link href="/feed.xml" aria-label="RSS Feed">
                <Rss className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-labelledby="foot-quick">
            <h2 id="foot-quick">Quick Links</h2>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/tags">Tags</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </nav>

          {/* Newsletter */}
          <div>
            <h2>Stay Updated</h2>
            <p className="mb-4" style={{ color: 'var(--gs-fg-2)' }}>
              Subscribe to get the latest posts delivered to your inbox.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* My other sites, drawn as the story map */}
        <StoryMap />

        <div className="gs-foot__base">
          <ul className="gs-legend" aria-label="Heat legend">
            <li><span className="gs-heat is-cold" aria-hidden="true" />cold</li>
            <li><span className="gs-heat is-heating" aria-hidden="true" />heating</li>
            <li><span className="gs-heat is-forged" aria-hidden="true" />forged</li>
          </ul>
          <p className="gs-foot__legal">© {currentYear} Ann Naser Nabil. All rights reserved.</p>
          <div className="nb-foot-legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
