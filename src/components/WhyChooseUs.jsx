import {
  BadgeDollarSign,
  CalendarCheck,
  Compass,
  Headphones,
  Users,
} from 'lucide-react';

const BENEFITS = [
  {
    icon: Compass,
    title: 'Carefully Selected Destinations',
    description:
      'Every destination, boutique hotel, and route is personally vetted by our travel specialists for safety, charm, and authenticity.',
    accent: 'bg-teal-50 text-teal-700',
  },
  {
    icon: BadgeDollarSign,
    title: 'Affordable Travel Packages',
    description:
      'Transparent pricing with bundled stays, local tours, and transfers—delivering exceptional value without surprise fees.',
    accent: 'bg-sky-50 text-sky-700',
  },
  {
    icon: Users,
    title: 'Experienced Travel Guides',
    description:
      'Explore alongside passionate local experts who share hidden viewpoints, cultural stories, and regional culinary gems.',
    accent: 'bg-cyan-50 text-cyan-700',
  },
  {
    icon: CalendarCheck,
    title: 'Easy Booking Experience',
    description:
      'Compare destinations, durations, and transparent per-person rates side by side to plan your getaway in minutes.',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    icon: Headphones,
    title: '24/7 Customer Support',
    description:
      'From itinerary adjustments to flight delays, our dedicated concierge team is ready around the clock wherever you roam.',
    accent: 'bg-indigo-50 text-indigo-700',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-700">
            About Us
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Why Choose ExploreWorld?
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            We combine thoughtful local curation with effortless planning so you can focus
            on the joy of discovery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.accent} transition-transform duration-300 group-hover:scale-105`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}

          {/* Highlight Card to balance 6-card grid cleanly */}
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-teal-700 via-teal-600 to-sky-700 p-6 text-white shadow-md">
            <div>
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-100">
                Our Promise
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold leading-snug">
                Crafted Around Your Pace
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-teal-50/90">
                Whether you crave serene island mornings or culture-rich city walks, every
                ExploreWorld itinerary adapts to how you love to travel.
              </p>
            </div>
            <a
              href="#destinations"
              className="mt-6 inline-flex w-fit items-center rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-teal-800 shadow-sm transition-colors hover:bg-teal-50"
            >
              Start Exploring
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
