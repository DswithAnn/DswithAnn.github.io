'use client';

import Link from 'next/link';
import { Search, Github, Twitter, Linkedin, Rss } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-surface-border bg-background-secondary">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-heading font-bold gradient-text">
                Ann Naser Nabil
              </span>
            </Link>
            <p className="text-text-secondary mb-4 max-w-md">
              Automation expert and technology thought leader.
              Sharing insights, tutorials, and best practices on automation and software development.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/AnnNaserNabil"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-tertiary hover:text-text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://x.com/ann_naser"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-tertiary hover:text-text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/ann-naser-nabil"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-tertiary hover:text-text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://glyphsmith.dev/"
                target="_blank"
                rel="me noopener"
                className="text-text-tertiary hover:text-text-primary transition-colors"
                aria-label="Glyphsmith"
                title="Glyphsmith — my research & engineering practice"
              >
                <svg viewBox="-42 0 210 210" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d="M0 63L84 147L63 168L42 147L42 115.5L36.75 110.25L0 147L63 210L126 147L42 63L63 42L84 63L84 94.5L89.25 99.75L126 63L63 0Z" /></svg>
              </a>
              <Link
                href="/feed.xml"
                className="text-text-tertiary hover:text-text-primary transition-colors"
                aria-label="RSS Feed"
              >
                <Rss className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-text-primary mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-text-secondary hover:text-primary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-text-secondary hover:text-primary-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/tags" className="text-text-secondary hover:text-primary-400 transition-colors">
                  Tags
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-text-secondary hover:text-primary-400 transition-colors">
                  About
                </Link>
              </li>
            </ul>
            <h3 className="font-heading font-semibold text-text-primary mt-6 mb-4">
              My other sites
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="https://glyphsmith.dev/" rel="me" className="text-text-secondary hover:text-primary-400 transition-colors">
                  glyphsmith.dev
                </a>
              </li>
              <li>
                <a href="https://ann.iam.bd/" rel="me" className="text-text-secondary hover:text-primary-400 transition-colors">
                  ann.iam.bd
                </a>
              </li>
              <li>
                <a href="https://nabil.ami.bd/" rel="me" className="text-text-secondary hover:text-primary-400 transition-colors">
                  nabil.ami.bd
                </a>
              </li>
              <li>
                <a href="https://nabil.dev.bd/" rel="me" className="text-text-secondary hover:text-primary-400 transition-colors">
                  nabil.dev.bd
                </a>
              </li>
              <li>
                <a href="https://ubermensch.is-a.dev/" rel="me" className="text-text-secondary hover:text-primary-400 transition-colors">
                  ubermensch.is-a.dev
                </a>
              </li>
              <li>
                <a href="https://ann-naser-nabil.github.io/" rel="me" className="text-text-secondary hover:text-primary-400 transition-colors">
                  ann-naser-nabil.github.io
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-heading font-semibold text-text-primary mb-4">
              Stay Updated
            </h3>
            <p className="text-text-secondary text-sm mb-4">
              Subscribe to get the latest posts delivered to your inbox.
            </p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="input-field text-sm"
                aria-label="Email address"
              />
              <button type="submit" className="btn-primary text-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-surface-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-tertiary text-sm">
            © {currentYear} Ann Naser Nabil. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/privacy" className="text-text-tertiary hover:text-text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-text-tertiary hover:text-text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
