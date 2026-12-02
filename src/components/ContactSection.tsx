import {
  ArrowUpRight,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onCopyEmail: () => void;
  onOpenResume: () => void;
}

export default function ContactSection({
  onCopyEmail,
  onOpenResume,
}: ContactSectionProps) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    onCopyEmail();
  };

  return (
    <section id="contact" className="pt-10 flex flex-col gap-6 scroll-mt-24">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-primary-container tracking-widest uppercase">
            06. Initiate Contact
          </span>
          <div className="h-0.5 w-12 bg-primary-container/40" />
        </div>
        <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] font-bold text-on-surface tracking-tight">
          Let&apos;s Build Something Exceptional
        </h2>
        <p className="text-[15px] text-on-surface-variant max-w-2xl leading-relaxed">
          Whether you have an engineering internship opening for Summer 2026, an
          upcoming hackathon squad opening, or want to discuss machine learning
          systems, feel free to reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Email Card with 1-Click Copy */}
        <div className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors duration-200 shadow-md border border-outline-variant/15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary-container shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-[11px] font-semibold text-on-surface-variant uppercase">
                Email
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-xs text-on-surface font-semibold truncate hover:text-primary-container transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            title="Copy Email"
            aria-label="Copy email address to clipboard"
            className="p-2 rounded-lg hover:bg-surface-container-high text-primary-container transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>

        {/* Phone Card */}
        <div className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors duration-200 shadow-md border border-outline-variant/15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary-container shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-[11px] font-semibold text-on-surface-variant uppercase">
                Direct Mobile
              </span>
              <a
                href={PROFILE.phoneHref}
                className="font-mono text-xs text-on-surface font-semibold hover:text-primary-container transition-colors tabular-nums"
              >
                {PROFILE.phone}
              </a>
            </div>
          </div>
          <ShieldCheck className="w-4 h-4 text-outline shrink-0" />
        </div>

        {/* GitHub Card */}
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors duration-200 shadow-md border border-outline-variant/15 flex items-center justify-between gap-3 group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary-container shrink-0 group-hover:bg-primary-container group-hover:text-on-primary-fixed transition-colors">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-[11px] font-semibold text-on-surface-variant uppercase">
                GitHub Repositories
              </span>
              <span className="font-mono text-xs text-on-surface font-semibold truncate group-hover:text-primary-container transition-colors">
                {PROFILE.githubHandle}
              </span>
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-outline group-hover:text-primary-container transition-colors shrink-0" />
        </a>

        {/* LinkedIn Card */}
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors duration-200 shadow-md border border-outline-variant/15 flex items-center justify-between gap-3 group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary-container shrink-0 group-hover:bg-primary-container group-hover:text-on-primary-fixed transition-colors">
              <Network className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-[11px] font-semibold text-on-surface-variant uppercase">
                LinkedIn Network
              </span>
              <span className="font-mono text-xs text-on-surface font-semibold truncate group-hover:text-primary-container transition-colors">
                {PROFILE.linkedinHandle}
              </span>
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-outline group-hover:text-primary-container transition-colors shrink-0" />
        </a>

        {/* Location Card */}
        <div className="p-4 rounded-xl bg-surface-container-low shadow-md border border-outline-variant/15 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary-container shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-mono text-[11px] font-semibold text-on-surface-variant uppercase">
              Location
            </span>
            <span className="text-[13px] text-on-surface font-semibold truncate">
              {PROFILE.location}
            </span>
          </div>
        </div>

        {/* Resume View & Download Card */}
        <div className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors duration-200 shadow-md border border-outline-variant/15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary-container shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-[11px] font-semibold text-on-surface-variant uppercase">
                Curriculum Vitae
              </span>
              <span className="font-mono text-xs text-on-surface font-semibold truncate">
                Resume (PDF)
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              className="px-2.5 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface font-mono text-xs font-medium transition-colors cursor-pointer"
            >
              View
            </button>
            <button
              type="button"
              onClick={async () => {
                try {
                  const res = await fetch(PROFILE.resumePdfUrl);
                  if (!res.ok) throw new Error('Fetch failed');
                  const blob = await res.blob();
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'Mounika_Chowdhary_K_Resume.pdf';
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                } catch {
                  onOpenResume();
                }
              }}
              aria-label="Download Resume PDF"
              title="Download Resume PDF"
              className="p-2 rounded-lg bg-primary-container hover:bg-primary text-on-primary-fixed transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
