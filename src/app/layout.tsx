import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SITE_IMAGE } from '@/lib/seo';
import '@/styles/globals.css';

// Fonts and family tokens come from the vendored Glyphsmith kit (public/glyphsmith/), no Google Fonts.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Configurable site metadata via environment variables
// Set these in .env.local or GitHub Actions environment
const siteConfig = {
  title: process.env.NEXT_PUBLIC_SITE_TITLE || 'Ann Naser Nabil',
  description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION || 'The workshop journal of Ann Naser Nabil: notes on automation, DevOps and the tools I work with.',
  author: process.env.NEXT_PUBLIC_SITE_AUTHOR || 'Ann Naser Nabil',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://nabil.iam.bd',
  twitter: process.env.NEXT_PUBLIC_TWITTER_HANDLE || 'ann_naser',
};

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
  keywords: ['automation', 'software development', 'technology', 'programming', 'tutorials', 'DevOps', 'AI', 'machine learning', 'consulting'],
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.author,
  metadataBase: siteConfig.url ? new URL(siteConfig.url) : undefined,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: siteConfig.title,
    description: siteConfig.description,
    images: [SITE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    images: [SITE_IMAGE.url],
    site: siteConfig.twitter ? `@${siteConfig.twitter.replace('@', '')}` : undefined,
    creator: siteConfig.twitter ? `@${siteConfig.twitter.replace('@', '')}` : undefined,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-gs-site="blog" suppressHydrationWarning>
      <head>
        <link rel="preload" href={`${basePath}/glyphsmith/fonts/chakra-petch-600.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href={`${basePath}/glyphsmith/fonts/inter-400.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href={`${basePath}/glyphsmith/glyphsmith-family.css`} />
      </head>
      <body className="font-body bg-background text-text-primary antialiased min-h-screen flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"@id\":\"https://glyphsmith.dev/#person\",\"name\":\"Ann Naser Nabil\",\"url\":\"https://glyphsmith.dev/\",\"mainEntityOfPage\":\"https://nabil.iam.bd/\",\"worksFor\":{\"@type\":\"Organization\",\"@id\":\"https://glyphsmith.dev/#org\",\"name\":\"Glyphsmith\",\"url\":\"https://glyphsmith.dev/\",\"sameAs\":[\"https://www.linkedin.com/company/glyphsmith\"]},\"sameAs\":[\"https://glyphsmith.dev/\",\"https://github.com/nabil0x\",\"https://www.linkedin.com/in/ann-naser-nabil\",\"https://scholar.google.com/citations?user=QtwobpUAAAAJ\",\"https://orcid.org/0009-0006-3561-045X\",\"https://www.wikidata.org/wiki/Q142707473\",\"https://x.com/ann_naser\",\"https://github.com/ann-naser-nabil\",\"https://huggingface.co/AnnNaserNabil\",\"https://www.kaggle.com/annnasernabil\",\"https://ann-naser.medium.com/\",\"https://ann.iam.bd/\",\"https://nabil.ami.bd/\",\"https://nabil.dev.bd/\",\"https://ubermensch.is-a.dev/\",\"https://ann-naser-nabil.github.io/\"]}" }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} value={{ light: 'gs-paper', dark: 'dark' }}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
