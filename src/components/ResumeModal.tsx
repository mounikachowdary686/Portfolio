import {
  ArrowRight,
  Download,
  FileText,
  Mail,
  Printer,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToContact: () => void;
}

const RESUME_SKILLS = [
  {
    group: 'Programming Languages',
    items: 'Python, C, C++, JavaScript, SQL',
  },
  {
    group: 'Web Technologies',
    items: 'HTML, CSS, React.js, Node.js',
  },
  {
    group: 'Database Technologies',
    items: 'MySQL, PostgreSQL, Supabase',
  },
  {
    group: 'AI & Machine Learning',
    items: 'Machine Learning, Data Analysis, Pandas, NumPy, Scikit-learn, Streamlit',
  },
  {
    group: 'Tools & Platforms',
    items: 'Git, GitHub, VS Code, Vercel',
  },
];

const RESUME_COURSEWORK = [
  'Data Structures and Algorithms',
  'Database Management Systems',
  'Artificial Intelligence',
  'Machine Learning',
  'Object-Oriented Programming',
  'Python Programming',
  'Advanced C Programming',
];

const RESUME_PROJECTS = [
  {
    title: 'AI-Based Student Performance Predictor',
    stack: 'Python, Machine Learning, Pandas, NumPy, Scikit-learn, Streamlit',
    bullets: [
      'Developed a machine learning-based application to predict student academic performance.',
      'Used factors such as study hours, attendance, assignment completion, and previous scores for prediction.',
      'Built an interactive Streamlit interface for user input and result visualization.',
    ],
  },
  {
    title: 'Blood Bank Management System',
    stack: 'React.js, Supabase, Vercel',
    bullets: [
      'Developed a web-based application for managing blood donor and availability information.',
      'Designed a responsive user interface for efficient navigation and data management.',
      'Integrated database functionality using Supabase.',
    ],
  },
  {
    title: 'IPL Ticket Booking System',
    stack: 'React.js, Supabase, Vite',
    bullets: [
      'Developed a web application for browsing IPL matches and booking tickets.',
      'Implemented routing, booking management, and database integration.',
      'Designed user-friendly pages for match details and booking history.',
    ],
  },
  {
    title: 'Personal Portfolio Website',
    stack: 'HTML, CSS, JavaScript, React.js',
    bullets: [
      'Created a personal portfolio website to showcase technical skills, projects, certifications, and achievements.',
      'Implemented responsive design and modern UI components.',
    ],
  },
];

const RESUME_CERTIFICATIONS = [
  'IBM Certification – Python for Data Science',
  'IBM Certification – Python Project for Data Science',
  'NPTEL Certification – Programming, Data Structures and Algorithms Using Python',
];

const RESUME_ACHIEVEMENTS = [
  'Participated in college-level hackathon activities and developed innovative technology solutions.',
  'Worked on AI/ML-based project ideas focused on solving real-world problems.',
  'Built multiple academic and personal projects using programming and web technologies.',
];

export default function ResumeModal({
  open,
  onClose,
  onJumpToContact,
}: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'document' | 'pdf'>('document');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(PROFILE.resumePdfUrl);
      if (!response.ok) throw new Error('Failed to fetch PDF');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Mounika_Chowdhary_K_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      const link = document.createElement('a');
      link.href = PROFILE.resumePdfUrl;
      link.download = 'Mounika_Chowdhary_K_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-xl bg-surface-container-low border border-outline-variant/30 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-surface-container flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/20 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-primary-container shrink-0" />
            <h3
              id="resume-modal-title"
              className="font-display text-base sm:text-lg font-bold text-on-surface truncate"
            >
              Resume — {PROFILE.name}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* View Mode Switch */}
            <div className="inline-flex p-0.5 rounded-lg bg-surface-container-lowest border border-outline-variant/20">
              <button
                type="button"
                onClick={() => setViewMode('document')}
                className={`px-2.5 py-1 rounded-md font-mono text-xs transition-colors cursor-pointer ${
                  viewMode === 'document'
                    ? 'bg-surface-container-high text-primary-container font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Resume View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-2.5 py-1 rounded-md font-mono text-xs transition-colors cursor-pointer ${
                  viewMode === 'pdf'
                    ? 'bg-surface-container-high text-primary-container font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Original PDF
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary-fixed font-mono text-xs font-bold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloading ? 'Downloading...' : 'Download PDF'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface font-mono text-xs transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-8 h-8 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {viewMode === 'document' ? (
            <div className="p-6 space-y-6">
              {/* Top Identity Banner */}
              <div className="p-5 rounded-xl bg-surface-container border border-outline-variant/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-display text-2xl font-extrabold text-on-surface tracking-tight">
                    MOUNIKA CHOWDHARY K
                  </h4>
                  <p className="font-mono text-xs text-primary-container mt-1">
                    B.Tech Computer Science Engineering (Artificial Intelligence &amp; Machine Learning) Student
                  </p>
                </div>
                <div className="font-mono text-xs text-on-surface-variant space-y-1 sm:text-right">
                  <div>{PROFILE.email}</div>
                  <div>Bangalore, Karnataka</div>
                  <div>{PROFILE.githubHandle}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Sidebar Column */}
                <div className="lg:col-span-4 space-y-5">
                  <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/15 space-y-3">
                    <h5 className="font-mono text-xs font-semibold text-primary-container uppercase tracking-wider">
                      Skills
                    </h5>
                    <div className="space-y-2.5 text-xs">
                      {RESUME_SKILLS.map((skill) => (
                        <div key={skill.group}>
                          <div className="font-semibold text-on-surface">
                            {skill.group}
                          </div>
                          <div className="text-on-surface-variant mt-0.5 leading-relaxed">
                            {skill.items}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/15 space-y-2.5">
                    <h5 className="font-mono text-xs font-semibold text-primary-container uppercase tracking-wider">
                      Coursework
                    </h5>
                    <ul className="space-y-1 text-xs text-on-surface-variant">
                      {RESUME_COURSEWORK.map((course) => (
                        <li key={course}>• {course}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/15 space-y-2.5">
                    <h5 className="font-mono text-xs font-semibold text-primary-container uppercase tracking-wider">
                      Certifications
                    </h5>
                    <ul className="space-y-2 text-xs text-on-surface-variant leading-relaxed">
                      {RESUME_CERTIFICATIONS.map((cert) => (
                        <li key={cert}>• {cert}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Main Column */}
                <div className="lg:col-span-8 space-y-5">
                  <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/15 space-y-2">
                    <h5 className="font-mono text-xs font-semibold text-primary-container uppercase tracking-wider">
                      Professional Summary
                    </h5>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Motivated Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, with knowledge of programming, web development, databases, and machine learning concepts. Skilled in Python, C, C++, JavaScript, SQL, and modern development tools. Experienced in building academic and personal projects involving AI/ML, web applications, and database systems.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/15 space-y-2">
                    <h5 className="font-mono text-xs font-semibold text-primary-container uppercase tracking-wider">
                      Education
                    </h5>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="font-semibold text-sm text-on-surface">
                        REVA University, Bangalore
                      </span>
                      <span className="font-mono text-xs text-primary">
                        2025 – Present
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant">
                      Bachelor of Technology – Computer Science Engineering (Artificial Intelligence &amp; Machine Learning)
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/15 space-y-4">
                    <h5 className="font-mono text-xs font-semibold text-primary-container uppercase tracking-wider">
                      Projects
                    </h5>
                    <div className="space-y-4">
                      {RESUME_PROJECTS.map((proj) => (
                        <div key={proj.title} className="space-y-1">
                          <div className="font-semibold text-sm text-on-surface">
                            {proj.title}
                          </div>
                          <div className="font-mono text-[11px] text-primary-container">
                            Technologies: {proj.stack}
                          </div>
                          <ul className="space-y-1 text-xs text-on-surface-variant pt-1">
                            {proj.bullets.map((b) => (
                              <li key={b}>• {b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/15 space-y-2">
                    <h5 className="font-mono text-xs font-semibold text-primary-container uppercase tracking-wider">
                      Achievements &amp; Activities
                    </h5>
                    <ul className="space-y-1.5 text-xs text-on-surface-variant">
                      {RESUME_ACHIEVEMENTS.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-[68vh] min-h-[460px] bg-surface-container-lowest flex flex-col">
              <object
                data={PROFILE.resumePdfUrl}
                type="application/pdf"
                className="w-full flex-1"
              >
                <div className="h-full flex flex-col items-center justify-center p-8 text-center gap-4">
                  <p className="text-sm text-on-surface-variant max-w-md">
                    Inline PDF preview is restricted in this embedded browser frame. Use the Resume View tab above or download your PDF directly below.
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    <button
                      type="button"
                      onClick={() => setViewMode('document')}
                      className="px-4 py-2 rounded-lg bg-surface-container-high text-on-surface font-mono text-xs font-semibold cursor-pointer"
                    >
                      Switch to Resume View
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-fixed font-mono text-xs font-bold cursor-pointer"
                    >
                      Download PDF
                    </button>
                  </div>
                </div>
              </object>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="px-6 py-3.5 bg-surface-container border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-primary-container transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>{PROFILE.email}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpToContact();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface font-mono text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Contact Channels</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
