import { llmsFullTxt } from '@/lib/llms';

export const dynamic = 'force-static';

// Static export writes this to out/llms-full.txt.
export function GET() {
  return new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
