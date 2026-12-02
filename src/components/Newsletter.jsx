import { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setError('Please enter a valid email address (e.g., traveler@example.com).');
      setSubscribedEmail('');
      return;
    }

    setError('');
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <section className="bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-teal-900 to-sky-900 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
          {/* Subtle decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-500/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-teal-300 backdrop-blur-sm">
              <Mail className="h-6 w-6" />
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Get Weekly Travel Inspiration & Exclusive Deals
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              Join 35,000+ explorers receiving seasonal destination guides, early-bird
              package offers, and curated travel tips.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
            >
              <div className="relative flex-1 sm:max-w-md">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white placeholder:text-slate-300 backdrop-blur-md transition-colors focus:border-teal-300 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-teal-400/40"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-950/30 transition-all duration-200 hover:bg-teal-400 cursor-pointer"
              >
                <span>Subscribe</span>
                <Send className="h-4 w-4" />
              </button>
            </form>

            {error && (
              <p
                role="alert"
                className="mt-3 text-xs font-medium text-rose-300 sm:text-sm"
              >
                {error}
              </p>
            )}

            {subscribedEmail && (
              <div
                role="status"
                className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-teal-500/20 px-4 py-2 text-xs font-medium text-teal-100 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-300" />
                <span>
                  Subscribed <strong>{subscribedEmail}</strong>! (Frontend preview — no
                  emails sent.)
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
