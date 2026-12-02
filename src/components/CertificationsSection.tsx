import { Award, BadgeCheck, Code2, Lightbulb, Trophy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { CertificationItem } from '../types/portfolio';

function CertIcon({ icon }: { icon: CertificationItem['icon'] }) {
  switch (icon) {
    case 'verified':
      return <BadgeCheck className="w-7 h-7" />;
    case 'code':
      return <Code2 className="w-7 h-7" />;
    case 'lightbulb':
      return <Lightbulb className="w-7 h-7" />;
    case 'trophy':
      return <Trophy className="w-7 h-7" />;
  }
}

export default function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="pt-10 flex flex-col gap-6 scroll-mt-24">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-primary-container tracking-widest uppercase">
            05. Credentials &amp; Honors
          </span>
          <div className="h-0.5 w-12 bg-primary-container/40" />
        </div>
        <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] font-bold text-on-surface tracking-tight">
          Verified Certifications &amp; Hackathons
        </h2>
        <p className="text-[15px] text-on-surface-variant max-w-xl">
          National competitive qualifications, industry skill credentials, and
          national engineering hackathon recognitions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {CERTIFICATIONS.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setSelectedCert(cert)}
            className="text-left p-6 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors duration-200 shadow-md border border-outline-variant/15 flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
          >
            <div className="flex flex-col gap-3">
              <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary-container">
                <CertIcon icon={cert.icon} />
              </div>
              <span className="font-mono text-[11px] font-semibold text-primary uppercase tracking-wider">
                {cert.issuerTag}
              </span>
              <h3 className="font-display text-lg font-bold text-on-surface leading-snug">
                {cert.title}
              </h3>
              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                {cert.description}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between font-mono text-xs w-full border-t border-outline-variant/15">
              <span className="text-on-surface-variant">{cert.organization}</span>
              <span className="text-primary-container font-semibold">
                {cert.status}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Credential Verification Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-surface-container-low border border-outline-variant/30 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-surface-container flex items-center justify-between border-b border-outline-variant/20">
              <div className="flex items-center gap-2 font-mono text-xs text-primary-container">
                <Award className="w-4 h-4" />
                <span>{selectedCert.issuerTag}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close credential details"
                className="w-8 h-8 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <h3
                id="cert-modal-title"
                className="font-display text-xl font-bold text-on-surface"
              >
                {selectedCert.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {selectedCert.details}
              </p>

              <div className="space-y-2">
                <span className="font-mono text-[11px] font-semibold text-outline uppercase tracking-wider">
                  Verified Competencies
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.verifiedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded bg-surface-container-high font-mono text-xs text-primary-container"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between font-mono text-xs">
                <span className="text-on-surface-variant">
                  Issuer: {selectedCert.organization}
                </span>
                <span className="text-primary-container font-semibold">
                  Status: {selectedCert.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
