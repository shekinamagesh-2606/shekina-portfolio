import {Award, GraduationCap, MapPin, School} from 'lucide-react';
import {EDUCATION_TIMELINE, ViewId} from '../../data/portfolioData';

interface EducationViewProps {
  onNavigate: (view: ViewId) => void;
}

export function EducationView({onNavigate}: EducationViewProps) {
  return (
    <section
      aria-label="Education"
      className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-cyan-400">
            Academic Background
          </p>
          <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Education Timeline
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('skills')}
          className="inline-flex min-h-[40px] cursor-pointer items-center self-start whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 sm:self-auto dark:border-cyan-500/30 dark:bg-[#0b162e] dark:text-cyan-200 dark:hover:border-cyan-400"
        >
          Next: Technical Skills
        </button>
      </div>

      {/* Glowing Vertical Timeline */}
      <div className="relative space-y-5 pl-7 sm:pl-10">
        {/* Vertical Timeline Line */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-2.5 w-px bg-gradient-to-b from-blue-500 via-cyan-400 to-slate-300 sm:left-4 dark:from-cyan-400 dark:via-blue-500 dark:to-slate-700"
        />

        {EDUCATION_TIMELINE.map((entry, idx) => {
          const isCollege = idx === 0;
          return (
            <div key={entry.id} className="relative">
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className={`absolute top-6 -left-7 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-10 sm:h-8 sm:w-8 ${
                  isCollege
                    ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-[0_0_16px_rgba(37,99,235,0.45)] dark:border-cyan-400 dark:bg-[#061228] dark:text-cyan-300 dark:shadow-[0_0_18px_rgba(34,211,238,0.45)]'
                    : 'border-slate-300 bg-white text-slate-600 dark:border-blue-500/50 dark:bg-[#09142b] dark:text-blue-300'
                }`}
              >
                {isCollege ? (
                  <GraduationCap className="hidden h-4 w-4 sm:block" />
                ) : (
                  <School className="hidden h-4 w-4 sm:block" />
                )}
              </div>

              {/* Timeline Entry Card */}
              <article className="glow-card rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm sm:p-6 dark:border-cyan-500/20 dark:bg-[#0a152b]/85">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-semibold tabular-nums text-blue-600 dark:text-cyan-300">
                        {entry.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.status}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                      {entry.institution}
                    </h3>

                    <p className="text-sm font-medium text-slate-700 sm:text-base dark:text-slate-200">
                      {entry.qualification}
                    </p>
                  </div>

                  {/* Highlight Score / Period Metric */}
                  <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
                    <div className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold tabular-nums text-blue-700 dark:text-cyan-300">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span>{entry.highlight}</span>
                    </div>
                    <div className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{entry.location}</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
