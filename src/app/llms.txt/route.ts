import { llmsTxt } from '@/lib/llms';

export const dynamic = 'force-static';

// Static export writes this to out/llms.txt.
export function GET() {
  return new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
