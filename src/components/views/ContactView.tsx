import {FormEvent, useState} from 'react';
import {CheckCircle2, ExternalLink, MapPin, Send} from 'lucide-react';
import {PROFILE_DATA} from '../../data/portfolioData';
import {LinkedInIcon} from '../LinkedInIcon';

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setError(null);
    setSubmitted(false);
  };

  return (
    <section
      aria-label="Contact"
      className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      <div className="mb-6 space-y-1.5">
        <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-cyan-400">
          Get In Touch
        </p>
        <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Contact
        </h2>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Public Connection Channels Only (No private contact info exposed) */}
        <aside className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm lg:col-span-5 dark:border-cyan-500/20 dark:bg-[#0a152b]/85">
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Connect with {PROFILE_DATA.name}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Open to internship collaborations, full stack learning opportunities, and academic networking. Reach out using the contact form or connect directly on LinkedIn.
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-card flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 transition-colors hover:border-blue-500 dark:border-cyan-500/25 dark:bg-[#060e20] dark:hover:border-cyan-400"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Professional Network</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    LinkedIn Profile
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400 dark:text-cyan-300" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-cyan-500/20 dark:bg-[#060e20]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {PROFILE_DATA.location}
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Personal phone numbers and private addresses are intentionally kept off public display.
          </p>
        </aside>

        {/* Right: Contact Form */}
        <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-cyan-500/20 dark:bg-[#0a152b]/85">
          {submitted ? (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:bg-cyan-400/15 dark:text-cyan-300">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Message Recorded
                </h3>
                <p className="max-w-md text-sm text-slate-600 dark:text-slate-300">
                  Thank you, <strong className="font-semibold text-slate-900 dark:text-white">{name}</strong>. Your inquiry has been validated. For direct messaging, feel free to connect on LinkedIn as well.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetForm}
                className="mt-2 min-h-[42px] cursor-pointer rounded-xl border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-cyan-500/30 dark:text-cyan-200 dark:hover:border-cyan-400"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-cyan-500/30 dark:bg-[#050b18] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-cyan-500/30 dark:bg-[#050b18] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Collaboration / General Inquiry"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-cyan-500/30 dark:bg-[#050b18] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-cyan-500/30 dark:bg-[#050b18] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:from-blue-500 hover:to-cyan-500 sm:w-auto dark:from-cyan-500 dark:to-blue-600 dark:shadow-cyan-500/20"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
