import {ChangeEvent, useRef, useState} from 'react';
import {Download, Eye, FileText, Info, Printer, Upload} from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  INTERNSHIP_DATA,
  PROFILE_DATA,
  SKILLS_DATA,
} from '../../data/portfolioData';

export function ResumeView() {
  const [showPreview, setShowPreview] = useState(true);
  const [uploadedPdfUrl, setUploadedPdfUrl] = useState<string | null>(null);
  const [uploadedPdfName, setUploadedPdfName] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  const handleUploadPdf = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (uploadedPdfUrl) {
      URL.revokeObjectURL(uploadedPdfUrl);
    }
    const blobUrl = URL.createObjectURL(file);
    setUploadedPdfUrl(blobUrl);
    setUploadedPdfName(file.name);
    setShowPreview(true);
    setStatusMessage(`Loaded "${file.name}" for local resume viewing and download.`);
    event.target.value = '';
  };

  const handleDownloadResume = () => {
    if (uploadedPdfUrl && uploadedPdfName) {
      const link = document.createElement('a');
      link.href = uploadedPdfUrl;
      link.download = uploadedPdfName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setStatusMessage(`Downloading ${uploadedPdfName}.`);
      return;
    }

    // Printable structured resume export when the static PDF is still a placeholder
    setShowPreview(true);
    setStatusMessage(
      'Resume PDF placeholder active: opening print/Save-as-PDF dialog for the structured summary. Add "Shekina_M_Resume.pdf" to the public/ folder to serve your official PDF file directly.'
    );
    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <section
      aria-label="Resume"
      className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      {/* Header & Controls */}
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-cyan-400">
            Curriculum Vitae
          </p>
          <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Resume
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowPreview((prev) => !prev)}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-cyan-500/30 dark:bg-[#0b162e] dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>{showPreview ? 'Hide Preview' : 'View Resume'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadResume}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:from-blue-500 hover:to-cyan-500 dark:from-cyan-500 dark:to-blue-600"
          >
            {uploadedPdfUrl ? (
              <Download className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Printer className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Download Resume</span>
          </button>

          <input
            ref={pdfInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleUploadPdf}
            className="hidden"
            aria-label="Preview local PDF resume"
          />
          <button
            type="button"
            onClick={() => pdfInputRef.current?.click()}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-[#060e20] dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Test PDF File</span>
          </button>
        </div>
      </div>

      {/* Honest Placeholder Notice */}
      <div className="no-print flex items-start gap-3 rounded-xl border border-blue-500/25 bg-blue-50/70 px-4 py-3 text-xs text-slate-700 dark:border-cyan-500/25 dark:bg-[#0a1630]/80 dark:text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
        <p>
          {statusMessage || (
            <>
              <strong>Resume PDF Placeholder:</strong> Place your official PDF at{' '}
              <code className="font-mono text-blue-700 dark:text-cyan-300">public/Shekina_M_Resume.pdf</code>{' '}
              before deployment, or click <strong>Test PDF File</strong> to preview a PDF locally. Below is your verified structured resume preview.
            </>
          )}
        </p>
      </div>

      {/* Resume Preview Area */}
      {showPreview ? (
        uploadedPdfUrl ? (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-cyan-500/25 dark:bg-[#0a152b]">
            <iframe
              src={uploadedPdfUrl}
              title="Uploaded Resume PDF Preview"
              className="h-[460px] w-full"
            />
          </div>
        ) : (
          <article className="print-only-resume rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-cyan-500/20 dark:bg-[#0a152b]/90">
            {/* Resume Header */}
            <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end dark:border-cyan-500/15">
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {PROFILE_DATA.name}
                </h3>
                <p className="text-sm font-medium text-blue-600 dark:text-cyan-300">
                  {PROFILE_DATA.degree} · {PROFILE_DATA.aspiration}
                </p>
              </div>
              <div className="text-xs text-slate-500 sm:text-right dark:text-slate-400">
                <p>{PROFILE_DATA.location}</p>
                <a
                  href={PROFILE_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline dark:text-cyan-300"
                >
                  linkedin.com/in/shekina-m-7a9178403
                </a>
              </div>
            </div>

            {/* Structured Sections */}
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Education */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-cyan-400">
                  Education
                </h4>
                <div className="space-y-3">
                  {EDUCATION_TIMELINE.map((edu) => (
                    <div key={edu.id} className="space-y-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {edu.institution}
                        </p>
                        <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {edu.qualification} · <span className="font-mono font-medium tabular-nums">{edu.highlight}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience & Skills */}
              <div className="space-y-5">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-cyan-400">
                    Internship
                  </h4>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {INTERNSHIP_DATA.title}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {INTERNSHIP_DATA.company} · {INTERNSHIP_DATA.location}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-cyan-400">
                    Technical Skills
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {SKILLS_DATA.map((s) => s.name).join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </article>
        )
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-cyan-500/25 dark:bg-[#0a152b]/60">
          <FileText className="h-10 w-10 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
          <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Resume Preview Hidden
          </p>
          <p className="max-w-md text-xs text-slate-500 dark:text-slate-400">
            Click <strong>View Resume</strong> above to inspect the structured resume summary or test a local PDF file.
          </p>
        </div>
      )}
    </section>
  );
}
