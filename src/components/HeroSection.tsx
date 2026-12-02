import { ArrowRight, Code2, FileText, Share2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE, TYPEWRITER_PHRASES } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(TYPEWRITER_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const current = TYPEWRITER_PHRASES[phraseIndex];
    let timeoutId: number;

    if (!isDeleting && charIndex === current.length) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex === 0) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
      }, 350);
    } else {
      const speed = isDeleting ? 36 : 72;
      timeoutId = window.setTimeout(() => {
        setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
      }, speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charIndex, isDeleting, phraseIndex]);

  const displayedText = TYPEWRITER_PHRASES[phraseIndex].slice(0, charIndex);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative pt-6 pb-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12"
    >
      {/* Glow Underlay */}
      <div
        aria-hidden="true"
        className="absolute -top-12 left-0 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none -z-10"
      />

      {/* Left Column: Bio & Core Pitch */}
      <div className="flex-1 flex flex-col items-start gap-4 z-10 w-full min-w-0">
        {/* Availability Indicator */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/30 shadow-md backdrop-blur-md">
          <span className="font-mono text-[11px] font-semibold text-primary tracking-wider uppercase">
            STATUS: {PROFILE.statusText}
          </span>
        </div>

        {/* Hero Headline & Typewriter Title */}
        <div className="flex flex-col gap-1.5 w-full">
          <span className="font-mono text-sm text-on-surface-variant font-medium tracking-wide">
            &gt; const engineer = &quot;Hello, I&apos;m&quot;;
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] lg:leading-[64px] text-transparent bg-clip-text bg-gradient-to-r from-primary-container via-primary to-secondary font-extrabold tracking-tight">
            {PROFILE.name}
          </h1>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-1">
            <span className="font-display text-lg sm:text-xl text-on-surface font-semibold">
              {PROFILE.roleTitle}
            </span>
            <span className="hidden sm:inline text-outline-variant font-mono text-xs">
              ::
            </span>
            <div className="inline-flex items-center gap-1 font-mono text-sm text-primary-container min-h-[22px]">
              <span>{displayedText}</span>
              <span
                aria-hidden="true"
                className="w-2 h-4 bg-primary-container animate-pulse inline-block"
              />
            </div>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          {PROFILE.bioHero}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2 w-full">
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container hover:bg-primary text-on-primary-fixed font-mono text-sm font-bold shadow-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface font-mono text-sm font-medium transition-all duration-200 shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
          >
            <FileText className="w-4 h-4 text-primary-container" />
            <span>View Resume</span>
          </button>
        </div>

        {/* Micro Social Bar */}
        <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs text-on-surface-variant">
          <span className="text-outline uppercase tracking-wider text-[11px] font-semibold">
            Network //
          </span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-primary-container transition-colors"
          >
            <Code2 className="w-4 h-4" />
            <span>{PROFILE.githubHandle}</span>
          </a>
          <span className="text-outline-variant" aria-hidden="true">
            ·
          </span>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-primary-container transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>LinkedIn Profile</span>
          </a>
        </div>
      </div>

      {/* Right Column: Circular Profile Portrait */}
      <div className="shrink-0 mt-4 lg:mt-0 z-10 flex justify-center">
        <div className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[350px] lg:h-[350px] rounded-full p-2 bg-surface-container-low border-2 border-primary-container/40 shadow-2xl">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-full bg-gradient-to-tr from-primary-container/20 via-transparent to-secondary-container/25 blur-2xl -z-10"
          />
          <div className="relative w-full h-full overflow-hidden rounded-full bg-surface-container-lowest">
            {!imgError ? (
              <img
                src={PROFILE.profileImageUrl}
                alt="Mounika Chowdhary K portrait"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-[50%_30%]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-surface-container text-on-surface-variant font-mono text-xs p-6 text-center">
                <span className="text-lg font-display font-bold text-primary-container">
                  MK
                </span>
                <span>Mounika Chowdhary K</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
