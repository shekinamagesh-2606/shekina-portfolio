import {useState} from 'react';
import {Award, Calendar, Plus, RotateCcw, X} from 'lucide-react';
import {
  CERTIFICATION_PLACEHOLDERS,
  CertificationPlaceholderSlot,
  ViewId,
} from '../../data/portfolioData';

interface CertificationsViewProps {
  onNavigate: (view: ViewId) => void;
}

export function CertificationsView({onNavigate}: CertificationsViewProps) {
  const [selectedSlot, setSelectedSlot] = useState<CertificationPlaceholderSlot | null>(null);
  const [customCerts, setCustomCerts] = useState<
    Record<string, {title: string; issuer: string; date: string}>
  >({});
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certDate, setCertDate] = useState('');

  const openModal = (slot: CertificationPlaceholderSlot) => {
    const existing = customCerts[slot.id];
    setCertTitle(existing?.title || '');
    setCertIssuer(existing?.issuer || '');
    setCertDate(existing?.date || '');
    setSelectedSlot(slot);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot || !certTitle.trim()) return;
    setCustomCerts((prev) => ({
      ...prev,
      [selectedSlot.id]: {
        title: certTitle.trim(),
        issuer: certIssuer.trim() || 'Issuing Organization',
        date: certDate.trim() || 'Date Added',
      },
    }));
    setSelectedSlot(null);
  };

  const handleReset = (slotId: string) => {
    setCustomCerts((prev) => {
      const next = {...prev};
      delete next[slotId];
      return next;
    });
    setSelectedSlot(null);
  };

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
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Structured certificate placeholders ready for verified course completions, internship credentials, and academic workshops as they are earned.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('resume')}
          className="inline-flex min-h-[40px] cursor-pointer items-center self-start whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 sm:self-auto dark:border-cyan-500/30 dark:bg-[#0b162e] dark:text-cyan-200 dark:hover:border-cyan-400"
        >
          Next: Resume
        </button>
      </div>

      {/* 3-Column Certificate Placeholder Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {CERTIFICATION_PLACEHOLDERS.map((slot) => {
          const saved = customCerts[slot.id];
          return (
            <article
              key={slot.id}
              className="glow-card flex flex-col justify-between gap-5 rounded-2xl border border-dashed border-slate-300 bg-white/85 p-6 shadow-sm dark:border-cyan-500/30 dark:bg-[#0a152b]/75"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-slate-400 dark:text-cyan-400/70">
                    Cert {slot.slotNumber}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-blue-600 dark:text-cyan-400">
                    {saved ? saved.issuer : slot.issuerHint}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {saved ? saved.title : slot.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {saved
                    ? `Added as a local certificate preview for your portfolio archive.`
                    : slot.description}
                </p>
              </div>

              <div className="space-y-4 border-t border-slate-200/80 pt-4 dark:border-cyan-500/15">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                  <span>{saved ? saved.date : 'Awaiting Certificate Upload'}</span>
                </div>

                <button
                  type="button"
                  onClick={() => openModal(slot)}
                  className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 dark:border-cyan-500/25 dark:bg-[#060e20] dark:text-cyan-200 dark:hover:border-cyan-400 dark:hover:bg-cyan-500/10"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{saved ? 'Edit Certificate Entry' : 'Add Certificate Slot'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Modal to test adding a certificate entry */}
      {selectedSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-slot-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-cyan-500/30 dark:bg-[#09142b]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-blue-600 dark:text-cyan-400">
                  Certificate Slot {selectedSlot.slotNumber}
                </p>
                <h3
                  id="cert-slot-modal-title"
                  className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-white"
                >
                  Preview Certificate Entry
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="cert-title"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Certificate Title
                </label>
                <input
                  id="cert-title"
                  type="text"
                  required
                  value={certTitle}
                  onChange={(e) => setCertTitle(e.target.value)}
                  placeholder="e.g., Full Stack Development Certificate"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-cyan-500/30 dark:bg-[#050b18] dark:text-white dark:focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="cert-issuer"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Issuing Organization
                </label>
                <input
                  id="cert-issuer"
                  type="text"
                  value={certIssuer}
                  onChange={(e) => setCertIssuer(e.target.value)}
                  placeholder="e.g., Digisailor"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-cyan-500/30 dark:bg-[#050b18] dark:text-white dark:focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="cert-date"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Issue Year / Month
                </label>
                <input
                  id="cert-date"
                  type="text"
                  value={certDate}
                  onChange={(e) => setCertDate(e.target.value)}
                  placeholder="e.g., 2026"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-cyan-500/30 dark:bg-[#050b18] dark:text-white dark:focus:border-cyan-400"
                />
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Note: To persist certificates permanently, add them to <code className="font-mono text-blue-600 dark:text-cyan-300">src/data/portfolioData.ts</code>.
              </p>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                {customCerts[selectedSlot.id] && (
                  <button
                    type="button"
                    onClick={() => handleReset(selectedSlot.id)}
                    className="mr-auto inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Slot</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedSlot(null)}
                  className="min-h-[40px] cursor-pointer rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                >
                  Apply Preview
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
