import { CheckCircle2, Clock, MapPin } from 'lucide-react';

export default function PackageCard({ pkg, onBookPackage }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70">
      {/* Header Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={pkg.image}
          alt={`${pkg.name} in ${pkg.destination}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
        />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-teal-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            {pkg.category}
          </span>
          {pkg.tag && (
            <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm">
              {pkg.tag}
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-medium text-white">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-teal-300" />
            {pkg.destination}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-teal-300" />
            {pkg.duration}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-slate-900">{pkg.name}</h3>

        <div className="mt-4 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            What’s Included
          </p>
          <ul className="mt-2.5 space-y-2">
            {pkg.included.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-slate-600"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Price & CTA */}
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <div>
            <span className="block text-xs font-medium text-slate-400">
              Package Price / Person
            </span>
            <span className="text-2xl font-bold text-slate-900">
              ${pkg.price.toLocaleString()}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onBookPackage(pkg)}
            className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-teal-700 hover:shadow cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
}
