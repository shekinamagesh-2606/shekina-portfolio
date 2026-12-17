import {useEffect, useState} from 'react';
import {Navbar} from './components/Navbar';
import {LinkedInIcon} from './components/LinkedInIcon';
import {HomeView} from './components/views/HomeView';
import {AboutView} from './components/views/AboutView';
import {EducationView} from './components/views/EducationView';
import {SkillsView} from './components/views/SkillsView';
import {InternshipView} from './components/views/InternshipView';
import {ProjectsView} from './components/views/ProjectsView';
import {CertificationsView} from './components/views/CertificationsView';
import {ResumeView} from './components/views/ResumeView';
import {ContactView} from './components/views/ContactView';
import {NAV_ITEMS, PROFILE_DATA, ViewId} from './data/portfolioData';

const VALID_VIEWS = new Set<ViewId>(NAV_ITEMS.map((item) => item.id));

function getInitialView(): ViewId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as ViewId;
  return VALID_VIEWS.has(hash) ? hash : 'home';
}

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem('shekina-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(getInitialView);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [customPhoto, setCustomPhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem('shekina-custom-photo');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('shekina-theme', theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as ViewId;
      if (VALID_VIEWS.has(hash)) {
        setActiveView(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: ViewId) => {
    setActiveView(view);
    if (window.location.hash !== `#${view}`) {
      window.history.pushState(null, '', `#${view}`);
    }
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handlePhotoChange = (dataUrl: string | null) => {
    setCustomPhoto(dataUrl);
    try {
      if (dataUrl) {
        localStorage.setItem('shekina-custom-photo', dataUrl);
      } else {
        localStorage.removeItem('shekina-custom-photo');
      }
    } catch {
      // Ignore storage errors for oversized local images
    }
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'home':
        return (
          <HomeView
            onNavigate={handleNavigate}
            customPhoto={customPhoto}
            onPhotoChange={handlePhotoChange}
          />
        );
      case 'about':
        return (
          <AboutView
            onNavigate={handleNavigate}
            customPhoto={customPhoto}
            onPhotoChange={handlePhotoChange}
          />
        );
      case 'education':
        return <EducationView onNavigate={handleNavigate} />;
      case 'skills':
        return <SkillsView />;
      case 'internship':
        return <InternshipView onNavigate={handleNavigate} />;
      case 'projects':
        return <ProjectsView onNavigate={handleNavigate} />;
      case 'certifications':
        return <CertificationsView onNavigate={handleNavigate} />;
      case 'resume':
        return <ResumeView />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView
            onNavigate={handleNavigate}
            customPhoto={customPhoto}
            onPhotoChange={handlePhotoChange}
          />
        );
    }
  };

  return (
    <div className="bg-tech-grid relative flex min-h-dvh flex-col overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#050b18] dark:text-slate-100">
      {/* Subtle Ambient Navy/Cyan Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/15" />
        <div className="absolute -right-24 -bottom-32 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-500/12" />
      </div>

      {/* Fixed Single-Row Top Navigation */}
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Full-Screen Single-View Stage (Zero long-scroll stacking) */}
      <main className="relative z-10 flex flex-1 flex-col">
        <div key={activeView} className="animate-view-enter flex flex-1 flex-col">
          {renderActiveView()}
        </div>
      </main>

      {/* Quiet Compact Footer */}
      <footer className="no-print relative z-10 border-t border-slate-200/70 bg-white/70 backdrop-blur-sm dark:border-cyan-500/10 dark:bg-[#050b18]/75">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-slate-500 sm:px-6 lg:px-8 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {PROFILE_DATA.name} · {PROFILE_DATA.location}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className="cursor-pointer font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              Contact
            </button>
            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
