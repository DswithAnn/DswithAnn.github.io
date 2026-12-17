import { getAllPosts, getAllTags, getPostBySlug } from '@/lib/posts';
import { abs, postPath, tagPath, SITE_URL } from '@/lib/seo';

// llms.txt and llms-full.txt, built from content/posts at export time so they never drift.
// Facts about Ann come from glyphsmith.dev/llms.txt; keep them in step with the hub.

// One line from the post's own excerpt: its first sentence, or the first two when the first is a fragment.
const firstSentence = (s: string) => {
  const t = s.replace(/\s+/g, ' ').trim();
  const parts = t.match(/[^.!?]+[.!?]+(\s|$)/g) || [t];
  let line = '';
  for (const p of parts) {
    line += p;
    if (line.trim().length >= 60) break;
  }
  return line.trim();
};

const day = (d: string) => String(d).slice(0, 10);

const INTRO = `# Ann Naser Nabil · The journal

> nabil.iam.bd is the workshop journal of Ann Naser Nabil: notes on automation, DevOps and the tools I work with. It is Chapter VI, "The journal", of the Glyphsmith family of sites; the hub is https://glyphsmith.dev.

Ann Naser Nabil is a researcher and AI systems builder based in Dhaka, Bangladesh. Ann works where economics meets language, building datasets and measures that turn news and central-bank text into evidence, mostly in Bangla and for the Global South, and building the software that puts that kind of work to use. Ann Naser Nabil is completing an MSc in Economics at Jahangirnagar University, is an AI engineer at B2G Soft, lead technical architect at Doshomik IELTS, Research Operation Lead at ResearchDen and lead researcher at LILA Lab. Glyphsmith (https://glyphsmith.dev) is the name Ann works under: research, tools and the rest of the work live there. Contact: ann.n.nabil@gmail.com.

This journal is the practical side: how to automate developer workflows, CI/CD, deployment, monitoring, documentation, code review, and marketing and sales operations.`;

export function llmsTxt(): string {
  const posts = getAllPosts();
  const tags = getAllTags();
  const lines: string[] = [INTRO, '', '## Posts'];
  for (const p of posts) {
    lines.push(`- [${p.title}](${abs(postPath(p.slug))}): ${firstSentence(p.excerpt)} Published ${day(p.date)}${p.updated ? `, updated ${day(p.updated)}` : ''}. Tags: ${p.tags.join(', ')}.`);
  }
  lines.push('', '## Tags');
  for (const t of tags) lines.push(`- [${t.name}](${abs(tagPath(t.name))}): ${t.count} ${t.count === 1 ? 'post' : 'posts'}`);
  lines.push(
    '',
    '## Pages',
    `- [Home](${SITE_URL}/): Who writes this journal and what it covers`,
    `- [Blog](${SITE_URL}/blog/): Every post, newest first`,
    `- [The die rack](${SITE_URL}/tags/): Every tag`,
    `- [About](${SITE_URL}/about/): About this journal and its author`,
    `- [RSS feed](${SITE_URL}/feed.xml): New posts`,
    `- [Full text](${SITE_URL}/llms-full.txt): Every post in full, as Markdown`,
    '',
    '## The Glyphsmith family',
    '- [Glyphsmith](https://glyphsmith.dev/): The hub. Research and engineering practice of Ann Naser Nabil. Also https://glyphsmith.dev/llms.txt',
    '- [Chapter I · The newsroom](https://ubermensch.is-a.dev/)',
    '- [Chapter II · The economics](https://ann-naser-nabil.github.io/)',
    '- [Chapter III · The research](https://ann.iam.bd/)',
    '- [Chapter IV · The automation](https://nabil.ami.bd/)',
    '- [Chapter V · The engineering](https://nabil.dev.bd/)',
    '- [Chapter VI · The journal](https://nabil.iam.bd/): this site',
    '- [Chapter VII · The forge](https://glyphsmith.dev/)',
    '',
    '## Elsewhere',
    '- https://github.com/Nabil0x',
    '- https://www.linkedin.com/in/ann-naser-nabil/',
    '- https://www.linkedin.com/company/glyphsmith',
    '- https://scholar.google.com/citations?user=QtwobpUAAAAJ',
    '- https://orcid.org/0009-0006-3561-045X',
    '- https://x.com/ann_naser',
    '',
  );
  return lines.join('\n');
}

export function llmsFullTxt(): string {
  const posts = getAllPosts();
  const out: string[] = [
    '# Ann Naser Nabil · The journal: full text',
    '',
    `> Every post on nabil.iam.bd, the workshop journal of Ann Naser Nabil (https://glyphsmith.dev), in full, as Markdown. Generated from the site's sources at build time. Index: ${SITE_URL}/llms.txt`,
    '',
  ];
  for (const meta of posts) {
    const p = getPostBySlug(meta.slug);
    if (!p) continue;
    // the body repeats the title as its own H1; the section heading below replaces it
    const body = p.content.replace(/^\s*#\s+[^\n]*\n+/, '').trim();
    out.push(
      '---',
      '',
      `# ${p.title}`,
      '',
      `- URL: ${abs(postPath(p.slug))}`,
      `- Author: ${p.author || 'Ann Naser Nabil'}`,
      `- Published: ${day(p.date)}${p.updated ? `\n- Updated: ${day(p.updated)}` : ''}`,
      `- Tags: ${p.tags.join(', ')}`,
      '',
      `> ${p.excerpt.replace(/\s+/g, ' ').trim()}`,
      '',
      body,
      '',
    );
  }
  return out.join('\n');
}
