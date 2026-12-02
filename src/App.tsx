/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';
import ResumeModal from './components/ResumeModal';
import SkillsSection from './components/SkillsSection';
import { ProjectItem } from './types/portfolio';

const SECTION_IDS = [
  'about',
  'education',
  'skills',
  'projects',
  'certifications',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const triggerCopyToast = () => {
    setToastVisible(true);
    window.setTimeout(() => setToastVisible(false), 2800);
  };

  const jumpToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-surface text-on-surface">
      {/* Ambient Background Layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-secondary-container/10 blur-[130px]" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-primary-container/10 blur-[140px]" />
        <div className="absolute bottom-10 left-1/10 w-[450px] h-[450px] rounded-full bg-surface-tint/5 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(219,252,255,0.03)_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      {/* Sticky Top Header */}
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Content Canvas */}
      <main className="relative z-10 w-full pt-20 bg-surface/50">
        <div className="w-full max-w-7xl mx-auto px-5 lg:px-12 flex flex-col gap-10 pb-12">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <CertificationsSection />
          <ContactSection
            onCopyEmail={triggerCopyToast}
            onOpenResume={() => setResumeOpen(true)}
          />

          {/* Return to Top Quick Action */}
          <div className="flex justify-center pt-6">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-primary-container font-mono text-xs transition-all duration-200 shadow-md border border-outline-variant/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Return to Terminal Origin</span>
            </button>
          </div>
        </div>
      </main>

      <Footer />

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onJumpToContact={jumpToContact}
      />

      {/* Clipboard Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary-fixed font-mono text-xs font-bold shadow-2xl transition-all duration-300 z-50 flex items-center gap-2 ${
          toastVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
      >
        <CheckCircle2 className="w-4 h-4" />
        <span>Email copied to clipboard!</span>
      </div>
    </div>
  );
}
