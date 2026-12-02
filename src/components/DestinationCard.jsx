import { Clock, MapPin, Star } from 'lucide-react';

export default function DestinationCard({ destination, onViewDetails, onBookNow }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70">
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"
        />

        {/* Top Badges */}
        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-teal-700 shadow-sm backdrop-blur-sm">
            {destination.category}
          </span>
          {destination.badge && (
            <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {destination.badge}
            </span>
          )}
        </div>

        {/* Bottom Location Overlay */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
          <div className="flex items-center gap-1.5 text-xs font-medium">
            <MapPin className="h-3.5 w-3.5 text-teal-300" />
            <span>{destination.country}</span>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-slate-950/70 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{destination.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 transition-colors group-hover:text-teal-700">
              {destination.name}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5 text-teal-600" />
              <span>{destination.duration}</span>
            </p>
          </div>

          <div className="text-right shrink-0">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-slate-400">
              From
            </span>
            <span className="text-lg font-bold text-teal-700">
              ${destination.price.toLocaleString()}
            </span>
          </div>
        </div>

        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
          {destination.shortDescription}
        </p>

        {/* Action Buttons */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => onViewDetails(destination)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 sm:text-sm cursor-pointer"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => onBookNow(destination)}
            className="rounded-xl bg-teal-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 sm:text-sm cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
}
