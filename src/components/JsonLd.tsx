import { ldJson } from '@/lib/seo';

/** Server-rendered JSON-LD, so crawlers see it in the raw HTML. */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson({ '@context': 'https://schema.org', ...data }) }} />;
}
