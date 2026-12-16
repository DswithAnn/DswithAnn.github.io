import { markdownToHtml } from '@/lib/markdown';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

// Long-form prose in the family reading style (see .nb-prose in globals.css).
export default async function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  const html = await markdownToHtml(content);

  return <div className={`prose nb-prose ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
