import { Braces, Brain, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { SkillGroup } from '../types/portfolio';

function SkillIcon({ icon }: { icon: SkillGroup['icon'] }) {
  switch (icon) {
    case 'data':
      return <Braces className="w-5 h-5" />;
    case 'web':
      return <Globe className="w-5 h-5" />;
    case 'database':
      return <Database className="w-5 h-5" />;
    case 'tools':
      return <Wrench className="w-5 h-5" />;
    case 'psychology':
      return <Brain className="w-5 h-5" />;
  }
}

export default function SkillsSection() {
  return (
    <section id="skills" className="pt-10 flex flex-col gap-6 scroll-mt-24">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-primary-container tracking-widest uppercase">
            03. Technical Capabilities
          </span>
          <div className="h-0.5 w-12 bg-primary-container/40" />
        </div>
        <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] font-bold text-on-surface tracking-tight">
          Skills Matrix &amp; Proficiencies
        </h2>
        <p className="text-[15px] text-on-surface-variant max-w-xl">
          Multi-domain toolset spanning low-level algorithms, dynamic client web
          applications, database schema management, and AI pipeline development.
        </p>
      </div>

      {/* 5 Bento Style Skill Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className={`${
              group.colSpan ?? ''
            } p-6 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors duration-200 shadow-md border border-outline-variant/15 flex flex-col justify-between`}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary-container">
                  <SkillIcon icon={group.icon} />
                </div>
                <span className="font-mono text-[11px] font-semibold text-outline uppercase tracking-wider">
                  {group.label}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-on-surface">
                {group.title}
              </h3>

              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                {group.description}
              </p>

              {group.skills && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`px-2.5 py-1 rounded bg-surface-container-high font-mono text-xs transition-colors ${
                        skill.highlighted
                          ? 'text-primary-container font-semibold'
                          : 'text-on-surface hover:text-primary-container'
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              )}

              {group.competencies && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  {group.competencies.map((comp) => (
                    <div
                      key={comp.title}
                      className="p-2.5 rounded bg-surface-container-high text-center"
                    >
                      <span className="font-mono text-xs text-primary font-semibold block">
                        {comp.title}
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        {comp.subtitle}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 bg-surface-container-lowest/50 p-2.5 rounded font-mono text-[11px] font-semibold text-outline flex items-center justify-between gap-2">
              <span>{group.footerLabel}</span>
              <span className="text-primary-container text-right">
                {group.footerValue}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
