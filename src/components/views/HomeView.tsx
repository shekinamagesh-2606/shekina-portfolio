import {ArrowRight, FileText, GraduationCap, Briefcase, MapPin} from 'lucide-react';
import {PROFILE_DATA, ViewId} from '../../data/portfolioData';
import {LinkedInIcon} from '../LinkedInIcon';
import {ProfileFrame} from '../ProfileFrame';
import {RotatingSkillText} from '../RotatingSkillText';

interface HomeViewProps {
  onNavigate: (view: ViewId) => void;
  customPhoto: string | null;
  onPhotoChange: (dataUrl: string | null) => void;
}

export function HomeView({onNavigate, customPhoto, onPhotoChange}: HomeViewProps) {
  return (
    <section
      aria-label="Home"
      className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      {/* Main Split Hero */}
      <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Introduction & Primary Actions */}
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm dark:text-cyan-300/90">
            <span>{PROFILE_DATA.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{PROFILE_DATA.academicPeriod}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE_DATA.degree}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hello, I&apos;m{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-cyan-300 dark:to-blue-400">
                {PROFILE_DATA.name}
              </span>
              .
            </h1>

            <p className="font-display text-xl font-semibold text-slate-800 sm:text-2xl dark:text-slate-100">
              {PROFILE_DATA.role}.
            </p>
            <p className="text-base font-medium text-blue-700 sm:text-lg dark:text-cyan-300/90">
              {PROFILE_DATA.aspiration}.
            </p>
          </div>

          {/* Animated Rotating Skill Text */}
          <div className="pt-1">
            <RotatingSkillText intervalMs={2200} />
          </div>

          {/* Primary CTA Buttons & LinkedIn */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-150 hover:from-blue-500 hover:to-cyan-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 dark:from-cyan-500 dark:to-blue-600 dark:shadow-cyan-500/20"
            >
              <span>Explore My Portfolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-blue-500 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 dark:border-cyan-500/35 dark:bg-[#0b162e] dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>View Resume</span>
            </button>

            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SHEKINA M LinkedIn Profile"
              title="Connect on LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-blue-700 transition-colors duration-150 hover:border-blue-500 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 dark:border-cyan-500/35 dark:bg-[#0b162e] dark:text-cyan-300 dark:hover:border-cyan-400 dark:hover:bg-cyan-500/15"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Right Column: Glowing Profile Image Frame */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <ProfileFrame
            customPhoto={customPhoto}
            onPhotoChange={onPhotoChange}
            size="lg"
            allowUpload={true}
          />
        </div>
      </div>

      {/* Bottom 3-Column Academic & Experience Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate('education')}
          className="glow-card flex cursor-pointer items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3.5 text-left dark:border-cyan-500/20 dark:bg-[#0a152b]/80"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-cyan-400/10 dark:text-cyan-300">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
              Education · <span className="font-mono tabular-nums">{PROFILE_DATA.academicPeriod}</span>
            </p>
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              {PROFILE_DATA.college}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('internship')}
          className="glow-card flex cursor-pointer items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3.5 text-left dark:border-cyan-500/20 dark:bg-[#0a152b]/80"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-cyan-400/10 dark:text-cyan-300">
            <Briefcase className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
              Internship · Thoothukudi
            </p>
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              Full Stack Intern at Digisailor
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="glow-card flex cursor-pointer items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3.5 text-left dark:border-cyan-500/20 dark:bg-[#0a152b]/80"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-cyan-400/10 dark:text-cyan-300">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
              Based In
            </p>
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              {PROFILE_DATA.location}
            </p>
          </div>
        </button>
      </div>
    </section>
  );
}
