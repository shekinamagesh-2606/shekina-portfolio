import {useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {NAV_ITEMS, PROFILE_DATA, ViewId} from '../data/portfolioData';

interface NavbarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({activeView, onNavigate, theme, onToggleTheme}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (view: ViewId) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print relative z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-cyan-500/15 dark:bg-[#050b18]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display cursor-pointer whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 dark:text-white dark:hover:text-cyan-300"
        >
          {PROFILE_DATA.name}
        </button>

        {/* Desktop Single-Row Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative cursor-pointer whitespace-nowrap shrink-0 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  isActive
                    ? 'text-blue-600 dark:text-cyan-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-1 h-0.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-cyan-400 dark:to-blue-500"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Actions: Theme Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-100/80 px-3 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-blue-400/50 hover:bg-white hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 dark:border-cyan-500/25 dark:bg-[#0b162e] dark:text-cyan-200 dark:hover:border-cyan-400/60 dark:hover:bg-[#102040] dark:hover:text-white"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-400/50 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 lg:hidden dark:border-cyan-500/25 dark:bg-[#0b162e] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-md lg:hidden dark:border-cyan-500/15 dark:bg-[#071022]/98">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'border-blue-500/40 bg-blue-50 text-blue-700 dark:border-cyan-400/50 dark:bg-cyan-500/15 dark:text-cyan-300'
                      : 'border-slate-200/80 bg-slate-50/70 text-slate-700 hover:border-blue-400/40 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0b162e] dark:text-slate-300 dark:hover:border-cyan-500/35 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
