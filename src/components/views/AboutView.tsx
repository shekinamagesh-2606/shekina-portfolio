import {ArrowRight, Building2, GraduationCap, MapPin, School} from 'lucide-react';
import {PROFILE_DATA, ViewId} from '../../data/portfolioData';
import {LinkedInIcon} from '../LinkedInIcon';
import {ProfileFrame} from '../ProfileFrame';

interface AboutViewProps {
  onNavigate: (view: ViewId) => void;
  customPhoto: string | null;
  onPhotoChange: (dataUrl: string | null) => void;
}

export function AboutView({onNavigate, customPhoto, onPhotoChange}: AboutViewProps) {
  return (
    <section
      aria-label="About"
      className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      <div className="mb-6 space-y-1.5">
        <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-cyan-400">
          Profile Overview
        </p>
        <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          About Me
        </h2>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Identity Card */}
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm lg:col-span-4 dark:border-cyan-500/20 dark:bg-[#0a152b]/85">
          <ProfileFrame
            customPhoto={customPhoto}
            onPhotoChange={onPhotoChange}
            size="md"
            allowUpload={false}
          />

          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {PROFILE_DATA.name}
            </h3>
            <p className="text-sm font-medium text-blue-600 dark:text-cyan-300">
              {PROFILE_DATA.degree}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {PROFILE_DATA.location} · <span className="font-mono tabular-nums">{PROFILE_DATA.academicPeriod}</span>
            </p>
          </div>

          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-cyan-500/25 dark:bg-[#060e20] dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <LinkedInIcon className="h-4 w-4 text-blue-600 dark:text-cyan-300" />
            <span>LinkedIn Profile</span>
          </a>
        </div>

        {/* Right Narrative & Verified Academic Highlights */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm sm:p-8 lg:col-span-8 dark:border-cyan-500/20 dark:bg-[#0a152b]/85">
          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold text-slate-900 sm:text-2xl dark:text-white">
              {PROFILE_DATA.role} &amp; {PROFILE_DATA.aspiration}
            </h3>

            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              I am <strong className="font-semibold text-slate-900 dark:text-white">{PROFILE_DATA.name}</strong>, an undergraduate student pursuing a{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">{PROFILE_DATA.degree}</strong> at{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">{PROFILE_DATA.college}</strong> ({PROFILE_DATA.academicPeriod}) in {PROFILE_DATA.location}.
            </p>

            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              I completed my secondary and higher secondary schooling at{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">{PROFILE_DATA.school}</strong>, securing{' '}
              <span className="font-mono font-semibold tabular-nums text-blue-600 dark:text-cyan-300">{PROFILE_DATA.marks.tenth}</span> in 10th grade and{' '}
              <span className="font-mono font-semibold tabular-nums text-blue-600 dark:text-cyan-300">{PROFILE_DATA.marks.twelfth}</span> in 12th grade. Alongside my core studies in C, C++, and Java, I gained practical industry exposure through a Full Stack Development Internship at{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">Digisailor</strong> in Thoothukudi.
            </p>
          </div>

          {/* Structured Fact Grid */}
          <div className="grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-5 sm:grid-cols-2 dark:border-cyan-500/15">
            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Undergraduate Institution</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{PROFILE_DATA.college}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <School className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Schooling</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{PROFILE_DATA.school}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Internship Experience</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Digisailor · Thoothukudi</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{PROFILE_DATA.location}</p>
              </div>
            </div>
          </div>

          {/* Quick View Switch Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('education')}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
            >
              <span>View Education Timeline</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('skills')}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-transparent px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-cyan-500/30 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <span>Explore Technical Skills</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
