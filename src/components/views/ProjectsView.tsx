import {useState} from 'react';
import {FolderGit2, Layers, Plus, RotateCcw, X} from 'lucide-react';
import {PROJECT_PLACEHOLDERS, ProjectPlaceholderSlot, ViewId} from '../../data/portfolioData';

interface ProjectsViewProps {
  onNavigate: (view: ViewId) => void;
}

export function ProjectsView({onNavigate}: ProjectsViewProps) {
  const [selectedSlot, setSelectedSlot] = useState<ProjectPlaceholderSlot | null>(null);
  const [customDrafts, setCustomDrafts] = useState<Record<string, {title: string; stack: string; summary: string}>>({});
  const [draftTitle, setDraftTitle] = useState('');
  const [draftStack, setDraftStack] = useState('');
  const [draftSummary, setDraftSummary] = useState('');

  const openSlotModal = (slot: ProjectPlaceholderSlot) => {
    const existing = customDrafts[slot.id];
    setDraftTitle(existing?.title || '');
    setDraftStack(existing?.stack || '');
    setDraftSummary(existing?.summary || '');
    setSelectedSlot(slot);
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot || !draftTitle.trim()) return;
    setCustomDrafts((prev) => ({
      ...prev,
      [selectedSlot.id]: {
        title: draftTitle.trim(),
        stack: draftStack.trim() || selectedSlot.intendedStack,
        summary: draftSummary.trim() || selectedSlot.description,
      },
    }));
    setSelectedSlot(null);
  };

  const handleResetDraft = (slotId: string) => {
    setCustomDrafts((prev) => {
      const next = {...prev};
      delete next[slotId];
      return next;
    });
    setSelectedSlot(null);
  };

  return (
    <section
      aria-label="Projects"
      className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-cyan-400">
            Project Showcase
          </p>
          <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Projects
          </h2>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Dedicated project slots reserved for upcoming engineering and full stack builds. Select any slot to preview how your future project details will appear.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('certifications')}
          className="inline-flex min-h-[40px] cursor-pointer items-center self-start whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 sm:self-auto dark:border-cyan-500/30 dark:bg-[#0b162e] dark:text-cyan-200 dark:hover:border-cyan-400"
        >
          Next: Certifications
        </button>
      </div>

      {/* 3-Column Placeholder Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PROJECT_PLACEHOLDERS.map((slot) => {
          const draft = customDrafts[slot.id];
          return (
            <article
              key={slot.id}
              className="glow-card flex flex-col justify-between gap-5 rounded-2xl border border-dashed border-slate-300 bg-white/85 p-6 shadow-sm dark:border-cyan-500/30 dark:bg-[#0a152b]/75"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
                    <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-slate-400 dark:text-cyan-400/70">
                    Slot {slot.slotNumber}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-blue-600 dark:text-cyan-400">
                    {draft ? 'Local Draft Preview' : slot.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {draft ? draft.title : slot.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {draft ? draft.summary : slot.description}
                </p>
              </div>

              <div className="space-y-4 border-t border-slate-200/80 pt-4 dark:border-cyan-500/15">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Layers className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                  <span className="truncate">{draft ? draft.stack : slot.intendedStack}</span>
                </div>

                <button
                  type="button"
                  onClick={() => openSlotModal(slot)}
                  className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 dark:border-cyan-500/25 dark:bg-[#060e20] dark:text-cyan-200 dark:hover:border-cyan-400 dark:hover:bg-cyan-500/10"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{draft ? 'Edit Draft Preview' : 'Add Project Preview'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Modal to preview/populate a placeholder slot */}
      {selectedSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-slot-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-cyan-500/30 dark:bg-[#09142b]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-blue-600 dark:text-cyan-400">
                  Placeholder Slot {selectedSlot.slotNumber}
                </p>
                <h3
                  id="project-slot-modal-title"
                  className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-white"
                >
                  Preview Project Entry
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

            <form onSubmit={handleSaveDraft} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="draft-project-title"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Project Title
                </label>
                <input
                  id="draft-project-title"
                  type="text"
                  required
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder="e.g., Student Attendance Tracker"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-cyan-500/30 dark:bg-[#050b18] dark:text-white dark:focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="draft-project-stack"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Technologies Used
                </label>
                <input
                  id="draft-project-stack"
                  type="text"
                  value={draftStack}
                  onChange={(e) => setDraftStack(e.target.value)}
                  placeholder="e.g., React · Node.js · TypeScript"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-cyan-500/30 dark:bg-[#050b18] dark:text-white dark:focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="draft-project-summary"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Short Summary
                </label>
                <textarea
                  id="draft-project-summary"
                  rows={3}
                  value={draftSummary}
                  onChange={(e) => setDraftSummary(e.target.value)}
                  placeholder="Brief description of what you built and learned."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-cyan-500/30 dark:bg-[#050b18] dark:text-white dark:focus:border-cyan-400"
                />
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Note: To permanently publish real projects, update <code className="font-mono text-blue-600 dark:text-cyan-300">src/data/portfolioData.ts</code> before pushing to GitHub.
              </p>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                {customDrafts[selectedSlot.id] && (
                  <button
                    type="button"
                    onClick={() => handleResetDraft(selectedSlot.id)}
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
