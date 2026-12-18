import {Award} from 'lucide-react';
import {ViewId} from '../../data/portfolioData';

interface CertificationsViewProps {
  onNavigate: (view: ViewId) => void;
}

export function CertificationsView({onNavigate}: CertificationsViewProps) {
  return (
    <section
      aria-label="Certifications"
      className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-cyan-400">
            Credentials Archive
          </p>
          <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Certifications
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('resume')}
          className="inline-flex min-h-[40px] cursor-pointer items-center self-start whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 sm:self-auto dark:border-cyan-500/30 dark:bg-[#0b162e] dark:text-cyan-200 dark:hover:border-cyan-400"
        >
          Next: Resume
        </button>
      </div>

      <div className="glow-card flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white/90 px-6 py-14 text-center shadow-sm sm:px-10 dark:border-cyan-500/25 dark:bg-[#0a152b]/85">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
          <Award className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
          No certificates added yet. Certificates will be updated here as I complete courses and training programs.
        </p>
      </div>
    </section>
  );
}
