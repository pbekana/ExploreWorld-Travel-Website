import {
  Compass,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Popular Destinations', href: '#destinations' },
  { label: 'Holiday Packages', href: '#packages' },
  { label: 'Why Choose Us', href: '#why-us' },
];

const POPULAR_LINKS = [
  'Bali, Indonesia',
  'Paris, France',
  'Santorini, Greece',
  'Maldives',
  'Tokyo, Japan',
  'Cape Town, South Africa',
];

export default function Footer({ onQuickDestinationSearch }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-sky-600 text-white">
                <Compass className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl font-bold text-white">
                Explore<span className="text-teal-400">World</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Curating memorable coastal retreats, cultural expeditions, and bespoke
              holiday packages across the globe since 2018.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={`ExploreWorld on ${label}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-slate-400 transition-colors hover:bg-teal-600 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-teal-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Popular Destinations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {POPULAR_LINKS.map((place) => {
                const city = place.split(',')[0];
                return (
                  <li key={place}>
                    <a
                      href="#destinations"
                      onClick={() => onQuickDestinationSearch(city)}
                      className="text-slate-400 transition-colors hover:text-teal-400"
                    >
                      {place}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <span>245 Harborview Promenade, Suite 410, Seattle, WA</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-400" />
                <span>+1 (800) 555-0194</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-teal-400" />
                <span>hello@exploreworld-demo.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {currentYear} ExploreWorld Travel. All rights reserved.</p>
          <p>Sample travel agency showcase — bookings & accounts are frontend demos.</p>
        </div>
      </div>
    </footer>
  );
}
