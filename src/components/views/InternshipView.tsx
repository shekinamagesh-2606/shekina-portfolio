import {ArrowRight, Briefcase, Building2, CheckCircle2, MapPin} from 'lucide-react';
import {INTERNSHIP_DATA, PROFILE_DATA, ViewId} from '../../data/portfolioData';
import {LinkedInIcon} from '../LinkedInIcon';

interface InternshipViewProps {
  onNavigate: (view: ViewId) => void;
}

export function InternshipView({onNavigate}: InternshipViewProps) {
  return (
    <section
      aria-label="Internship"
      className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      <div className="mb-6 space-y-1.5">
        <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-cyan-400">
          Practical Industry Exposure
        </p>
        <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Internship Experience
        </h2>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Main Internship Card */}
        <article className="glow-card flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm sm:p-8 lg:col-span-8 dark:border-cyan-500/25 dark:bg-[#0a152b]/85">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-cyan-300">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                {INTERNSHIP_DATA.company}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {INTERNSHIP_DATA.location}
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {INTERNSHIP_DATA.title}
            </h3>

            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {INTERNSHIP_DATA.summary}
            </p>
          </div>

          <div className="space-y-3 border-t border-slate-200/80 pt-5 dark:border-cyan-500/15">
            <p className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              Training Focus Areas
            </p>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INTERNSHIP_DATA.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Side Organization Summary & Actions */}
        <aside className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm lg:col-span-4 dark:border-cyan-500/20 dark:bg-[#0a152b]/85">
          <div className="space-y-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
              <Briefcase className="h-6 w-6" aria-hidden="true" />
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Organization</p>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {INTERNSHIP_DATA.company}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Role</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Full Stack Development Intern
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {INTERNSHIP_DATA.location}, Tamil Nadu
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
            >
              <span>View Projects Section</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-transparent px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-cyan-500/30 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
