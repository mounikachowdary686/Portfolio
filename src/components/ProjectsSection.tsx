import {
  BookOpen,
  Cpu,
  ExternalLink,
  Film,
  FolderOpen,
  PlayCircle,
  Satellite,
  Terminal,
  Utensils,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All (8)' },
  { id: 'aiml', label: 'AI & ML' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'systems', label: 'Systems / IoT' },
];

function ProjectIcon({ icon }: { icon: ProjectItem['icon'] }) {
  switch (icon) {
    case 'folder':
      return <FolderOpen className="w-4 h-4 shrink-0" />;
    case 'satellite':
      return <Satellite className="w-4 h-4 shrink-0" />;
    case 'book':
      return <BookOpen className="w-4 h-4 shrink-0" />;
    case 'restaurant':
      return <Utensils className="w-4 h-4 shrink-0" />;
    case 'movie':
      return <Film className="w-4 h-4 shrink-0" />;
    case 'wallet':
      return <Wallet className="w-4 h-4 shrink-0" />;
    case 'memory':
      return <Cpu className="w-4 h-4 shrink-0" />;
  }
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="pt-10 flex flex-col gap-6 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold text-primary-container tracking-widest uppercase">
              04. Featured Work
            </span>
            <div className="h-0.5 w-12 bg-primary-container/40" />
          </div>
          <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] font-bold text-on-surface tracking-tight">
            Built with Code, Data &amp; Logic
          </h2>
          <p className="text-[15px] text-on-surface-variant max-w-xl">
            Selected portfolio of production software, AI prototypes, utility tools,
            and IoT micro-controller applications.
          </p>
        </div>

        {/* Interactive Filter Segmented Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex p-1 rounded-lg bg-surface-container-low border border-outline-variant/20 shadow-sm flex-wrap gap-1 self-start md:self-auto"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3 py-1.5 rounded font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container ${
                  isSelected
                    ? 'font-semibold bg-primary-container text-on-primary-fixed'
                    : 'font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors duration-200 shadow-md border border-outline-variant/15 flex flex-col justify-between overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-on-surface-variant">
                <span
                  className={`flex items-center gap-1.5 text-primary-container truncate ${
                    project.isFlagship ? 'font-semibold' : ''
                  }`}
                >
                  <ProjectIcon icon={project.icon} />
                  <span className="truncate">{project.path}</span>
                </span>
                <span
                  className={`font-mono text-[11px] font-semibold uppercase tracking-wider shrink-0 ${
                    project.isFlagship
                      ? 'text-primary'
                      : project.category === 'systems'
                        ? 'text-tertiary'
                        : 'text-outline'
                  }`}
                >
                  {project.categoryLabel}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-on-surface">
                {project.title}
              </h3>

              <p className="text-[15px] text-on-surface-variant leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack Tags as Clean Metadata */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-1 font-mono text-xs">
                {project.tags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-2.5">
                    <span
                      className={
                        tag === project.primaryTag
                          ? 'text-primary-container font-semibold'
                          : 'text-on-surface-variant'
                      }
                    >
                      {tag}
                    </span>
                    {idx < project.tags.length - 1 && (
                      <span className="text-outline-variant" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="px-6 py-3 bg-surface-container-lowest/60 border-t border-outline-variant/15 flex items-center justify-between gap-4">
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface hover:text-primary-container transition-colors whitespace-nowrap"
              >
                <Terminal className="w-4 h-4" />
                <span>{project.sourceLabel}</span>
              </a>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-primary-container hover:text-primary transition-colors font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded px-1.5 py-1"
              >
                <span>{project.demoLabel}</span>
                {project.category === 'systems' ? (
                  <PlayCircle className="w-4 h-4" />
                ) : (
                  <ExternalLink className="w-4 h-4" />
                )}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
