import { BadgeCheck, GraduationCap, Medal } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="pt-10 flex flex-col gap-6 scroll-mt-24">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-primary-container tracking-widest uppercase">
            02. Education Journey
          </span>
          <div className="h-0.5 w-12 bg-primary-container/40" />
        </div>
        <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] font-bold text-on-surface tracking-tight">
          Academic Background &amp; Milestones
        </h2>
      </div>

      {/* Segmented Vertical Timeline */}
      <div className="relative pl-6 sm:pl-10 space-y-8">
        {/* Connecting Vertical Rail */}
        <div
          aria-hidden="true"
          className="absolute left-2.5 sm:left-4 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary-container via-secondary-container to-surface-container-high"
        />

        {EDUCATION_ITEMS.map((item) => {
          const isPrimary = item.accent === 'primary';
          return (
            <div key={item.id} className="relative group">
              {/* Timeline Anchor */}
              <div className="absolute -left-6 sm:-left-10 top-1.5 w-6 h-6 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-lg">
                <span
                  className={`w-2.5 h-2.5 rounded-full transition-transform duration-300 group-hover:scale-125 ${
                    isPrimary ? 'bg-primary-container' : 'bg-secondary'
                  }`}
                />
              </div>

              <div className="p-6 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors duration-200 shadow-md border border-outline-variant/15 flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex flex-col gap-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span
                      className={`font-semibold uppercase tracking-wider ${
                        isPrimary ? 'text-primary-container' : 'text-secondary'
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="text-outline-variant" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-on-surface-variant tabular-nums">
                      {item.batch}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-[28px] sm:leading-9 font-bold text-on-surface">
                    {item.institution}
                  </h3>

                  <p
                    className={`text-base sm:text-lg font-medium ${
                      isPrimary ? 'text-primary' : 'text-secondary'
                    }`}
                  >
                    {item.degree}
                  </p>

                  {item.specialization && (
                    <p className="text-[15px] text-on-surface-variant">
                      <span className="text-on-surface font-semibold">
                        Specialization:
                      </span>{' '}
                      {item.specialization}
                    </p>
                  )}

                  <p className="text-[15px] text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights && (
                    <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-on-surface-variant">
                      {item.highlights.map((tag, idx) => (
                        <span key={tag} className="inline-flex items-center gap-3">
                          <span>{tag}</span>
                          {idx < item.highlights!.length - 1 && (
                            <span className="text-outline-variant" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.honorAward && (
                    <div className="pt-2 flex items-center gap-2 font-mono text-xs text-primary-container font-semibold">
                      <BadgeCheck className="w-4 h-4 shrink-0" />
                      <span>{item.honorAward}</span>
                    </div>
                  )}
                </div>

                <div className="shrink-0 flex md:flex-col items-center md:items-end justify-between md:justify-start gap-2 pt-2 md:pt-0">
                  <div className="px-3 py-1.5 rounded-lg bg-surface-container-high flex items-center gap-2">
                    {isPrimary ? (
                      <GraduationCap className="w-5 h-5 text-primary-container" />
                    ) : (
                      <Medal className="w-5 h-5 text-secondary" />
                    )}
                    <span className="font-mono text-xs font-semibold text-on-surface whitespace-nowrap">
                      {item.tierLabel}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-on-surface-variant">
                    {item.location}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
