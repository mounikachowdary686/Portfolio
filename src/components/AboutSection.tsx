import { Award, MapPin, Terminal, Zap } from 'lucide-react';
import { ABOUT_METRICS } from '../data/portfolioData';

const FOCUS_DOMAINS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Full-Stack Engineering',
  'IoT & Embedded Systems',
];

function MetricIcon({ icon }: { icon: 'terminal' | 'award' | 'bolt' | 'pin' }) {
  switch (icon) {
    case 'terminal':
      return <Terminal className="w-5 h-5" />;
    case 'award':
      return <Award className="w-5 h-5" />;
    case 'bolt':
      return <Zap className="w-5 h-5" />;
    case 'pin':
      return <MapPin className="w-5 h-5" />;
  }
}

export default function AboutSection() {
  return (
    <section id="about" className="pt-10 flex flex-col gap-6 scroll-mt-24">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-primary-container tracking-widest uppercase">
            01. About Me
          </span>
          <div className="h-0.5 w-12 bg-primary-container/40" />
        </div>
        <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] font-bold text-on-surface tracking-tight">
          Engineering Intelligence &amp; Building Scalable Systems
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Story Column */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="p-6 rounded-xl bg-surface-container-low backdrop-blur-xl shadow-lg border border-outline-variant/15 flex flex-col gap-4">
            <p className="text-base sm:text-lg text-on-surface leading-relaxed">
              I am currently pursuing my{' '}
              <span className="text-primary-container font-semibold">
                B.Tech degree in Computer Science Engineering (Artificial Intelligence and
                Machine Learning)
              </span>{' '}
              at REVA University, Bangalore. My engineering journey is defined by a curiosity
              to comprehend how deep learning models map to intuitive, robust software systems.
            </p>
            <p className="text-[15px] text-on-surface-variant leading-relaxed">
              I have hands-on experience in full-stack web architectures, relational and cloud
              backend databases (Supabase, MySQL), embedded hardware prototyping, and AI
              application development. Whether writing asynchronous algorithms or architecting
              clean UI layers in React and Tailwind, I center reliability and clean
              maintainability.
            </p>
            <p className="text-[15px] text-on-surface-variant leading-relaxed">
              As a fast learner who thrives in high-stakes hackathons, I continually explore
              modern developer toolchains and state-of-the-art frameworks to bridge
              theoretical machine learning concepts with production reality.
            </p>

            {/* Focus Domains */}
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-primary">
              {FOCUS_DOMAINS.map((domain, idx) => (
                <span key={domain} className="inline-flex items-center gap-3">
                  <span>{domain}</span>
                  {idx < FOCUS_DOMAINS.length - 1 && (
                    <span className="text-outline-variant" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Metrics & Quick Info Bento */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 tabular-nums">
          {ABOUT_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="p-4 rounded-xl bg-surface-container-low shadow-md border border-outline-variant/15 flex flex-col gap-1"
            >
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary-container mb-2">
                <MetricIcon icon={metric.icon} />
              </div>
              <span
                className={`font-display font-bold text-on-surface ${
                  metric.value.length > 4 ? 'text-xl' : 'text-[28px] leading-9'
                }`}
              >
                {metric.value}
              </span>
              <span className="font-mono text-xs text-on-surface-variant">
                {metric.label}
              </span>
              <span className="font-mono text-[11px] font-semibold text-primary tracking-wider uppercase">
                {metric.sublabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
