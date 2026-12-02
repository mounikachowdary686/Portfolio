import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative z-10 w-full bg-surface-container-lowest/90 backdrop-blur-xl border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-5 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-sm text-primary-container font-semibold">
              {PROFILE.shortMark}
            </span>
            <span className="font-mono text-xs text-on-surface-variant">
              — Portfolio Terminal
            </span>
          </div>
          <p className="text-[13px] text-on-surface-variant text-center md:text-left">
            © 2026 {PROFILE.name} | Built with passion for technology
          </p>
        </div>

        <div className="font-mono text-[11px] font-semibold text-primary uppercase tracking-wider">
          Available for Summer 2026 Internships
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-on-surface-variant hover:text-primary-container transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-on-surface-variant hover:text-primary-container transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono text-xs text-on-surface-variant hover:text-primary-container transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
