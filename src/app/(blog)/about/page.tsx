import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b border-surface-border">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <h1 className="nb-title mb-6">
              About AutoMation Services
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
                Hi, I&apos;m Ann Naser Nabil. This blog is my platform for sharing knowledge,
                insights, and best practices in automation, software development, and technology.
                I believe in the power of continuous learning and making technical content
                accessible to everyone.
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
                  href="https://github.com/AnnNaserNabil"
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
