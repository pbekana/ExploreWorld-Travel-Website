import { Quote, Star } from 'lucide-react';
import { testimonials } from '../data/testimonials.js';

export default function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-sky-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700">
            Traveler Stories
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Loved by Explorers Worldwide
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Real reflections from guests who discovered new horizons with ExploreWorld.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((review) => {
            const fullStars = Math.round(review.rating);
            return (
              <article
                key={review.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 transition-all duration-300 hover:bg-white hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      aria-label={`Rated ${review.rating} out of 5 stars`}
                      className="flex items-center gap-0.5"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < fullStars
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-teal-200" />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-200/70 pt-4">
                  <div
                    aria-hidden="true"
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-xs ${review.avatarColor}`}
                  >
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {review.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {review.location} • {review.trip}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
