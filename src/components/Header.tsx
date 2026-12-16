'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Menu, X, Search, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HERE } from '@/lib/family';
import { Glyph } from './Family';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const pathname = usePathname();
  const currentTheme = mounted ? resolvedTheme : 'dark';

  // Handle theme toggle
  const toggleTheme = () => {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  };

  // Wait for client-side mounting to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Blog' },
    { href: '/tags', label: 'Tags' },
    { href: '/about', label: 'About' },
  ];

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="nb-header fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-2 h-16">
          {/* Family lockup: gold S (the hub), the site name, the chapter mark */}
          <div className="gs-lockup">
            <a className="gs-lockup__s" href="https://glyphsmith.dev/" rel="me" aria-label="Glyphsmith: the hub and the last chapter">
              <Glyph />
            </a>
            <Link className="gs-lockup__name" href="/">Ann Naser Nabil</Link>
            <span className="gs-chmark">
              <b>Ch. {HERE.numeral}</b>
              <span className="gs-chmark__t"> · {HERE.chapterTitle}</span>
            </span>
          </div>

          {/* Desktop Navigation & Actions */}
          <div className="flex items-center gap-4 md:gap-8">
            <nav className="nb-nav hidden md:flex items-center gap-8" aria-label="Main">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? 'page' : undefined}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center">
              {/* Search */}
              <Link href="/search" className="nb-icon-btn" aria-label="Search">
                <Search className="w-5 h-5" />
              </Link>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                disabled={!mounted}
                className="nb-icon-btn disabled:opacity-50"
                aria-label="Toggle theme"
              >
                {mounted ? (
                  currentTheme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />
                ) : (
                  <span className="w-5 h-5" />
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="nb-icon-btn md:hidden"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden border-t border-surface-border bg-background-secondary overflow-hidden transition-[max-height,opacity] duration-200',
          isMenuOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0 invisible'
        )}
      >
        <nav className="nb-nav container mx-auto px-4 py-2 flex flex-col" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              aria-current={isActive(link.href) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
