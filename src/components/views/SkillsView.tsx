import {useState} from 'react';
import {Code2, Cpu, FileSpreadsheet, FileText, Keyboard, Laptop, Presentation, Terminal} from 'lucide-react';
import {SKILLS_DATA, SkillItem} from '../../data/portfolioData';
import {RotatingSkillText} from '../RotatingSkillText';

type SkillFilter = 'all' | 'Programming' | 'Productivity & Core';

function getSkillIcon(skillId: string) {
  switch (skillId) {
    case 'c-programming':
      return Terminal;
    case 'cpp-programming':
      return Cpu;
    case 'java':
      return Code2;
    case 'typing':
      return Keyboard;
    case 'libreoffice-writer':
      return FileText;
    case 'libreoffice-calc':
      return FileSpreadsheet;
    case 'libreoffice-impress':
      return Presentation;
    default:
      return Laptop;
  }
}

export function SkillsView() {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const filteredSkills: SkillItem[] =
    filter === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === filter);

  return (
    <section
      aria-label="Skills"
      className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      {/* Header + Filter Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-cyan-400">
            Core Competencies
          </p>
          <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Technical Skills
          </h2>
        </div>

        {/* Interactive Filter Segmented Control */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1 dark:border-cyan-500/20 dark:bg-[#09142b]"
        >
          {(
            [
              {id: 'all', label: 'All Skills'},
              {id: 'Programming', label: 'Programming'},
              {id: 'Productivity & Core', label: 'Productivity & Core'},
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  active
                    ? 'bg-white text-blue-600 shadow-sm dark:bg-cyan-500/20 dark:text-cyan-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Rotating Skill Text Spotlight */}
      <RotatingSkillText intervalMs={2400} interactive={true} size="showcase" />

      {/* Animated Skill Cards Grid (No invented proficiency percentages) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredSkills.map((skill, index) => {
          const Icon = getSkillIcon(skill.id);
          return (
            <article
              key={skill.id}
              style={{animationDelay: `${index * 40}ms`}}
              className="glow-card animate-view-enter flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm dark:border-cyan-500/20 dark:bg-[#0a152b]/85 dark:hover:border-cyan-400/50"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-500 dark:text-cyan-300/75">
                    {skill.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {skill.name}
                  </h3>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {skill.summary}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
