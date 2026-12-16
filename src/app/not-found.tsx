import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { HomeIcon } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-[70vh] flex items-center justify-center pt-16">
        <div className="text-center px-4">
          <p className="nb-kicker mb-4">Not found</p>
          <h1 className="nb-title mb-4 text-accent">404</h1>
          <h2 className="nb-h3 mb-4">
            Page not found
          </h2>
          <p className="text-text-secondary text-lg mb-8 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            href="/"
            className="btn-primary"
          >
            <HomeIcon className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
