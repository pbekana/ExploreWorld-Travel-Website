import { Compass, RotateCcw } from 'lucide-react';
import DestinationCard from './DestinationCard.jsx';
import SearchFilter from './SearchFilter.jsx';

export default function Destinations({
  destinations,
  totalCount,
  searchQuery,
  onSearchChange,
  continent,
  onContinentChange,
  category,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  durationFilter,
  onDurationChange,
  onResetFilters,
  onViewDetails,
  onBookNow,
}) {
  return (
    <section id="destinations" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-700">
            Popular Destinations
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Handpicked Places Around the Globe
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Compare starting prices, trip lengths, and traveler ratings—then filter by region
            or travel style to find your next escape.
          </p>
        </div>

        {/* Dynamic Search & Filters */}
        <div className="mt-10">
          <SearchFilter
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            continent={continent}
            onContinentChange={onContinentChange}
            category={category}
            onCategoryChange={onCategoryChange}
            priceRange={priceRange}
            onPriceRangeChange={onPriceRangeChange}
            durationFilter={durationFilter}
            onDurationChange={onDurationChange}
            onReset={onResetFilters}
            totalCount={totalCount}
            filteredCount={destinations.length}
          />
        </div>

        {/* Destination Grid or Empty State */}
        {destinations.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {destinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onViewDetails={onViewDetails}
                onBookNow={onBookNow}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-xs">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
              <Compass className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
              No destinations match your filters
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              Try adjusting your search term, widening the price range, or resetting the active
              filters to see all {totalCount} featured destinations.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
