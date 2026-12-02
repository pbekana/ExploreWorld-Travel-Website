import { useEffect } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Star, X } from 'lucide-react';

export default function DestinationModal({ destination, onClose, onBookNow }) {
  useEffect(() => {
    if (!destination) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [destination, onClose]);

  if (!destination) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="destination-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <img
            src={destination.image}
            alt={`${destination.name}, ${destination.country}`}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
          />
          <button
            type="button"
            aria-label="Close destination details"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md transition-colors hover:bg-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-teal-500 px-3 py-1 text-white">
                {destination.category}
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 backdrop-blur-md">
                {destination.continent}
              </span>
            </div>
            <h3
              id="destination-modal-title"
              className="mt-2 font-display text-2xl font-bold sm:text-3xl"
            >
              {destination.name}, {destination.country}
            </h3>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-3">
            <div className="flex items-center gap-2.5">
              <Clock className="h-5 w-5 text-teal-600" />
              <div>
                <p className="text-xs text-slate-500">Duration</p>
                <p className="text-sm font-semibold text-slate-900">
                  {destination.duration}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Calendar className="h-5 w-5 text-teal-600" />
              <div>
                <p className="text-xs text-slate-500">Best Season</p>
                <p className="text-sm font-semibold text-slate-900">
                  {destination.bestTime}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              <div>
                <p className="text-xs text-slate-500">Traveler Rating</p>
                <p className="text-sm font-semibold text-slate-900">
                  {destination.rating.toFixed(1)} ({destination.reviewsCount} reviews)
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {destination.fullDescription}
          </p>

          <div className="mt-6">
            <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-900">
              <MapPin className="h-4 w-4 text-teal-600" />
              Trip Highlights
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {destination.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Starting From
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-bold text-teal-700">
                  ${destination.price.toLocaleString()}
                </span>
                <span className="text-sm text-slate-500">/ person</span>
              </div>
            </div>

            <div className="flex w-full gap-3 sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:flex-initial cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookNow(destination);
                }}
                className="flex-1 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 sm:flex-initial cursor-pointer"
              >
                Book This Trip
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
