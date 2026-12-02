import { useState } from 'react';
import { holidayPackages, packageCategories } from '../data/packages.js';
import PackageCard from './PackageCard.jsx';

export default function HolidayPackages({ onBookPackage }) {
  const [selectedCategory, setSelectedCategory] = useState('All Packages');

  const visiblePackages =
    selectedCategory === 'All Packages'
      ? holidayPackages
      : holidayPackages.filter((pkg) => pkg.category === selectedCategory);

  return (
    <section id="packages" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-sky-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700">
              Holiday Packages
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Tailored Packages for Every Kind of Traveler
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Transparent all-in-one itineraries with handpicked stays, transfers, and local
              experiences included.
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Holiday package categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {packageCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Packages Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onBookPackage={onBookPackage} />
          ))}
        </div>
      </div>
    </section>
  );
}
