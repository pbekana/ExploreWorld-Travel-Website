import { ArrowRight, Compass, Globe2, ShieldCheck, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-slate-900 text-white"
    >
      {/* Background Image */}
      <img
        src="/images/hero.jpg"
        alt="Turquoise ocean bay framed by sunlit tropical coastal cliffs"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Contrast Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/85 via-slate-900/65 to-slate-900/35"
      />

      <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pb-28 lg:pt-32">
        <div className="max-w-2xl text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-200 backdrop-blur-md sm:text-sm">
            <Compass className="h-4 w-4 text-teal-300" />
            Curated Journeys Across 6 Continents
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Discover the World, One Journey at a Time.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            From sunlit Aegean cliffs and serene overwater sanctuaries to vibrant cultural
            capitals, explore handpicked destinations and seamless holiday packages crafted
            around your pace.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#destinations"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-900/30 transition-all duration-200 hover:bg-teal-400 hover:-translate-y-0.5 sm:text-base"
            >
              Explore Destinations
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 sm:text-base"
            >
              View Holiday Packages
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-3 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300 backdrop-blur-sm">
                <Globe2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">50+ Destinations</p>
                <p className="text-xs text-slate-300">Handpicked worldwide</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300 backdrop-blur-sm">
                <Star className="h-5 w-5 fill-amber-300" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">4.9 / 5 Rating</p>
                <p className="text-xs text-slate-300">12,000+ traveler reviews</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300 backdrop-blur-sm">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">Flexible Booking</p>
                <p className="text-xs text-slate-300">24/7 trip assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
