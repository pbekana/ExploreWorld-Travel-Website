import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Info, Users, X } from 'lucide-react';

export default function BookingModal({ item, onClose }) {
  const [travelers, setTravelers] = useState(2);
  const [departureDate, setDepartureDate] = useState('2027-04-15');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setError('');
    setTravelers(2);
    setFullName('');
    setEmail('');
    setNotes('');
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const title = item.name;
  const subtitle = item.destination || item.country;
  const estimatedTotal = item.price * travelers;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close booking preview"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
              <Info className="h-3.5 w-3.5" />
              Interactive Booking Demo
            </span>

            <h3
              id="booking-modal-title"
              className="mt-3 font-display text-2xl font-bold text-slate-900"
            >
              Request Trip Inquiry
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              <strong className="text-slate-900">{title}</strong> — {subtitle} (
              {item.duration})
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    <Calendar className="h-3.5 w-3.5 text-teal-600" />
                    Preferred Departure
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-travelers"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    <Users className="h-3.5 w-3.5 text-teal-600" />
                    Travelers
                  </label>
                  <select
                    id="booking-travelers"
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6].map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? 'Traveler' : 'Travelers'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                >
                  Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                >
                  Email Address
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                >
                  Special Requests (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows="2"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Airport pickup, dietary preferences, room view..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-600">
                  {error}
                </p>
              )}

              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">
                    ${item.price.toLocaleString()} × {travelers}{' '}
                    {travelers === 1 ? 'traveler' : 'travelers'}
                  </span>
                  <span className="text-lg font-bold text-teal-700">
                    ${estimatedTotal.toLocaleString()}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-500">
                  Frontend demonstration only — no live payment or reservation is made.
                </p>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 cursor-pointer"
              >
                Preview Booking Request
              </button>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
              Demo Inquiry Submitted
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Thank you, <strong className="text-slate-900">{fullName}</strong>! Your
              sample itinerary summary for{' '}
              <strong className="text-slate-900">{title}</strong> ({travelers}{' '}
              {travelers === 1 ? 'traveler' : 'travelers'}, departing{' '}
              <strong className="text-slate-900">{departureDate}</strong>) has been
              prepared.
            </p>
            <div className="mt-5 rounded-2xl border border-teal-100 bg-teal-50/70 p-4 text-left text-xs text-teal-900">
              <p className="font-semibold">Frontend Demonstration Notice</p>
              <p className="mt-1 text-teal-800">
                Estimated total: ${estimatedTotal.toLocaleString()}. No real reservation,
                email dispatch, or payment charge occurred.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
            >
              Back to ExploreWorld
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
