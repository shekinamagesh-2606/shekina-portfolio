import {ChangeEvent, useRef, useState} from 'react';
import {Camera, RotateCcw, User} from 'lucide-react';
import {PROFILE_DATA} from '../data/portfolioData';

interface ProfileFrameProps {
  customPhoto: string | null;
  onPhotoChange: (dataUrl: string | null) => void;
  size?: 'lg' | 'md';
  allowUpload?: boolean;
}

export function ProfileFrame({
  customPhoto,
  onPhotoChange,
  size = 'lg',
  allowUpload = true,
}: ProfileFrameProps) {
  const [imageError, setImageError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeSrc = customPhoto || PROFILE_DATA.profileImagePlaceholder;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageError(false);
        onPhotoChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const containerSize =
    size === 'lg'
      ? 'w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px]'
      : 'w-44 h-44 sm:w-52 sm:h-52';

  return (
    <div className="flex flex-col items-center gap-3">
      <div className={`relative ${containerSize} p-2`}>
        {/* Outer Glowing Futuristic Frame */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-3xl border border-blue-500/30 bg-gradient-to-br from-cyan-400/20 via-blue-600/10 to-transparent shadow-[0_0_45px_-12px_rgba(37,99,235,0.3)] dark:border-cyan-400/35 dark:from-cyan-400/18 dark:via-blue-500/10 dark:shadow-[0_0_55px_-10px_rgba(34,211,238,0.28)]"
        />

        {/* Corner Geometric Frame Brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-5 w-5 rounded-tl-xl border-t-2 border-l-2 border-blue-600 dark:border-cyan-400"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-5 w-5 rounded-tr-xl border-t-2 border-r-2 border-cyan-500 dark:border-blue-400"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 rounded-bl-xl border-b-2 border-l-2 border-cyan-500 dark:border-blue-400"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 rounded-br-xl border-b-2 border-r-2 border-blue-600 dark:border-cyan-400"
        />

        {/* Inner Image Surface */}
        <div className="relative h-full w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-100 to-blue-50 dark:border-cyan-400/25 dark:from-[#0a1630] dark:to-[#060e20]">
          {!imageError ? (
            <img
              src={activeSrc}
              alt={`${PROFILE_DATA.name} profile portrait`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/25 bg-blue-500/10 text-blue-600 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
                <User className="h-8 w-8" aria-hidden="true" />
              </div>
              <span className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {PROFILE_DATA.name}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Profile Image Placeholder
              </span>
            </div>
          )}

          {/* Bottom Subtle Caption Scrim */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent px-4 py-3">
            <p className="text-xs font-medium tracking-wide text-cyan-200">
              {customPhoto ? 'Custom Photo Preview' : 'Profile Placeholder · Replaceable'}
            </p>
          </div>
        </div>
      </div>

      {allowUpload && (
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Upload profile photo preview"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/50 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 dark:border-cyan-500/25 dark:bg-[#0b162e] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
          >
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{customPhoto ? 'Change Photo' : 'Preview Your Photo'}</span>
          </button>

          {customPhoto && (
            <button
              type="button"
              onClick={() => {
                setImageError(false);
                onPhotoChange(null);
              }}
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-[#0b162e] dark:text-slate-300 dark:hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
