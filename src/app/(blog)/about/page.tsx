import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import { pageMeta, PERSON_ID, SITE_URL, WEBSITE_ID } from '@/lib/seo';

const DESCRIPTION = 'About this journal and its author, Ann Naser Nabil: a researcher and AI systems builder in Dhaka who works where economics meets language.';

export const metadata = pageMeta({
  title: 'About this journal | Ann Naser Nabil',
  description: DESCRIPTION,
  path: '/about/',
  type: 'profile',
});

const LD = {
  '@type': 'AboutPage',
  '@id': `${SITE_URL}/about/`,
  url: `${SITE_URL}/about/`,
  name: 'About this journal',
  description: DESCRIPTION,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': PERSON_ID },
  mainEntity: { '@id': PERSON_ID },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <JsonLd data={LD} />
      {/* Header */}
      <section className="border-b border-surface-border">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <h1 className="nb-title mb-6">
              About this journal
            </h1>
            <p className="nb-lede">
              Insights on automation and technology by Ann Naser Nabil.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-12">
            {/* About Author */}
            <div>
              <h2 className="nb-h2 mb-4">
                About the Author
              </h2>
              <p className="text-text-secondary text-[1.0625rem] leading-relaxed">
                I&apos;m Ann Naser Nabil, a researcher and AI systems builder in Dhaka. I work where
                economics meets language: I build datasets and measures that turn news and central-bank
                text into evidence, mostly in Bangla and for the Global South, and I build the software
                that puts that kind of work to use.
              </p>
              <p className="text-text-secondary text-[1.0625rem] leading-relaxed mt-4">
                I&apos;m lead technical architect at Doshomik IELTS, an AI engineer at B2G Soft,
                Research Operation Lead at ResearchDen and lead researcher at LILA Lab, and I&apos;m
                completing an MSc in Economics at Jahangirnagar University. Glyphsmith is the name I
                work under: see{' '}
                <a href="https://glyphsmith.dev/" className="text-accent hover:underline">glyphsmith.dev</a>.
              </p>
            </div>

            {/* What I Cover */}
            <div>
              <h2 className="nb-h2 mb-4">
                What I Cover
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Automation & DevOps',
                  'Web Development',
                  'System Design',
                  'Cloud Infrastructure',
                  'Programming Languages',
                  'Software Architecture',
                  'Best Practices',
                  'Career Advice',
                ].map((topic) => (
                  <div key={topic} className="gs-plate">
                    <div className="flex items-center gap-3 px-4 py-3">
                      <span className="gs-heat is-forged" aria-hidden="true" />
                      <span className="text-text-primary">{topic}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h2 className="nb-h2 mb-4">
                Built With
              </h2>
              <p className="text-text-secondary mb-4">
                This blog is built using modern web technologies:
              </p>
              <div className="flex flex-wrap gap-2">
                {['Next.js 14', 'TypeScript', 'Tailwind CSS', 'React', 'App Router'].map((tech) => (
                  <span
                    key={tech}
                    className="gs-pill is-forged"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h2 className="nb-h2 mb-4">
                Get in Touch
              </h2>
              <p className="text-text-secondary mb-6">
                Have questions, suggestions, or want to contribute? I&apos;d love to hear from you.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:ann.n.nabil@gmail.com"
                  className="btn-secondary"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Email Me
                </a>
                <a
                  href="https://github.com/nabil0x"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href="https://x.com/ann_naser"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Twitter className="w-4 h-4" aria-hidden="true" />
                  Twitter
                </a>
                <a
                  href="https://linkedin.com/in/ann-naser-nabil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
