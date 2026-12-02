import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';

const CONTINENTS = ['All', 'Asia', 'Europe', 'Africa', 'Middle East'];
const CATEGORIES = ['All', 'Beach', 'Cultural', 'Luxury', 'Adventure'];
const PRICE_RANGES = [
  { value: 'all', label: 'Any Price' },
  { value: 'under-1500', label: 'Under $1,500' },
  { value: '1500-2000', label: '$1,500 – $2,000' },
  { value: 'over-2000', label: 'Over $2,000' },
];
const DURATIONS = [
  { value: 'all', label: 'Any Duration' },
  { value: 'short', label: 'Short (1–5 Days)' },
  { value: 'medium', label: 'Medium (6–7 Days)' },
  { value: 'long', label: 'Extended (8+ Days)' },
];

export default function SearchFilter({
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
  onReset,
  totalCount,
  filteredCount,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    continent !== 'All' ||
    category !== 'All' ||
    priceRange !== 'all' ||
    durationFilter !== 'all';

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-lg shadow-slate-200/60 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <SlidersHorizontal className="h-4 w-4 text-teal-600" />
          <span>Find Your Ideal Destination</span>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <span className="text-slate-500">
            Showing <strong className="text-slate-900">{filteredCount}</strong> of{' '}
            {totalCount} destinations
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-700 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Primary Inputs Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Search by name */}
        <div className="relative">
          <label htmlFor="destination-search" className="sr-only">
            Search destinations
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="destination-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search city or country..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search text"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Continent */}
        <div>
          <label htmlFor="continent-filter" className="sr-only">
            Filter by continent
          </label>
          <select
            id="continent-filter"
            value={continent}
            onChange={(e) => onContinentChange(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 transition-colors focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 cursor-pointer"
          >
            {CONTINENTS.map((item) => (
              <option key={item} value={item}>
                {item === 'All' ? 'All Continents' : item}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label htmlFor="price-filter" className="sr-only">
            Filter by price range
          </label>
          <select
            id="price-filter"
            value={priceRange}
            onChange={(e) => onPriceRangeChange(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 transition-colors focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 cursor-pointer"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        {/* Trip Duration */}
        <div>
          <label htmlFor="duration-filter" className="sr-only">
            Filter by trip duration
          </label>
          <select
            id="duration-filter"
            value={durationFilter}
            onChange={(e) => onDurationChange(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 transition-colors focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 cursor-pointer"
          >
            {DURATIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
        <span className="mr-1 text-xs font-medium uppercase tracking-wider text-slate-400">
          Style:
        </span>
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                active
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat === 'All' ? 'All Experiences' : cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
