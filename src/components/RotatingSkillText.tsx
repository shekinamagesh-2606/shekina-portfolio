import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Pause, Play} from 'lucide-react';
import {SKILLS_DATA} from '../data/portfolioData';

interface RotatingSkillTextProps {
  intervalMs?: number;
  interactive?: boolean;
  size?: 'hero' | 'showcase';
}

export function RotatingSkillText({
  intervalMs = 2400,
  interactive = false,
  size = 'hero',
}: RotatingSkillTextProps) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const [paused, setPaused] = useState(false);

  const skillNames = SKILLS_DATA.map((skill) => skill.name);

  useEffect(() => {
    if (paused) return;

    const fadeOutTimer = window.setTimeout(() => {
      setPhase('out');
    }, intervalMs - 300);

    const nextTimer = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % skillNames.length);
      setPhase('in');
    }, intervalMs);

    return () => {
      window.clearTimeout(fadeOutTimer);
      window.clearTimeout(nextTimer);
    };
  }, [index, paused, intervalMs, skillNames.length]);

  const handleStep = (direction: -1 | 1) => {
    setPhase('out');
    window.setTimeout(() => {
      setIndex((prev) => (prev + direction + skillNames.length) % skillNames.length);
      setPhase('in');
    }, 180);
  };

  const currentSkill = SKILLS_DATA[index];

  if (size === 'showcase') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm sm:p-6 dark:border-cyan-500/25 dark:bg-[#0a1630]/85 dark:shadow-[0_0_32px_-12px_rgba(34,211,238,0.2)]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
              Active Skill Spotlight · {currentSkill.category}
            </p>
            <div className="mt-1.5 min-h-[2.5rem] overflow-hidden sm:min-h-[3rem]">
              <p
                key={`${currentSkill.id}-${index}`}
                className={`font-display text-2xl font-bold tracking-tight text-blue-600 sm:text-3xl dark:text-cyan-300 ${
                  phase === 'in' ? 'animate-skill-in' : 'animate-skill-out'
                }`}
              >
                {currentSkill.name}
              </p>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {currentSkill.summary}
            </p>
          </div>

          {interactive && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous skill"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-cyan-500/25 dark:bg-[#060e20] dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-cyan-500/25 dark:bg-[#060e20] dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                {paused ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next skill"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-cyan-500/25 dark:bg-[#060e20] dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 shadow-sm dark:border-cyan-500/30 dark:bg-[#0a1630]/80 dark:shadow-[0_0_24px_-8px_rgba(34,211,238,0.25)]">
      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
        Technical Skill
      </span>
      <span aria-hidden="true" className="h-4 w-px bg-slate-200 dark:bg-cyan-500/30" />
      <div className="min-w-[195px] overflow-hidden sm:min-w-[230px]">
        <span
          key={`${currentSkill.id}-${index}`}
          className={`font-display inline-block text-base font-semibold text-blue-600 sm:text-lg dark:text-cyan-300 ${
            phase === 'in' ? 'animate-skill-in' : 'animate-skill-out'
          }`}
        >
          {currentSkill.name}
        </span>
      </div>
    </div>
  );
}
