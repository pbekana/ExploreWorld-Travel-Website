import { useMemo, useState } from 'react';
import { destinations as allDestinations } from '../data/destinations.js';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Destinations from '../components/Destinations.jsx';
import HolidayPackages from '../components/HolidayPackages.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Newsletter from '../components/Newsletter.jsx';
import Footer from '../components/Footer.jsx';
import DestinationModal from '../components/DestinationModal.jsx';
import BookingModal from '../components/BookingModal.jsx';
import AuthModal from '../components/AuthModal.jsx';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [continent, setContinent] = useState('All');
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('all');
  const [durationFilter, setDurationFilter] = useState('all');

  const [selectedDestination, setSelectedDestination] = useState(null);
  const [bookingItem, setBookingItem] = useState(null);
  const [authMode, setAuthMode] = useState(null);

  const filteredDestinations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allDestinations.filter((dest) => {
      const matchesSearch =
        query === '' ||
        dest.name.toLowerCase().includes(query) ||
        dest.country.toLowerCase().includes(query) ||
        dest.continent.toLowerCase().includes(query);

      const matchesContinent =
        continent === 'All' || dest.continent === continent;

      const matchesCategory =
        category === 'All' || dest.category === category;

      let matchesPrice = true;
      if (priceRange === 'under-1500') matchesPrice = dest.price < 1500;
      else if (priceRange === '1500-2000')
        matchesPrice = dest.price >= 1500 && dest.price <= 2000;
      else if (priceRange === 'over-2000') matchesPrice = dest.price > 2000;

      let matchesDuration = true;
      if (durationFilter === 'short') matchesDuration = dest.durationDays <= 5;
      else if (durationFilter === 'medium')
        matchesDuration = dest.durationDays >= 6 && dest.durationDays <= 7;
      else if (durationFilter === 'long') matchesDuration = dest.durationDays >= 8;

      return (
        matchesSearch &&
        matchesContinent &&
        matchesCategory &&
        matchesPrice &&
        matchesDuration
      );
    });
  }, [searchQuery, continent, category, priceRange, durationFilter]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setContinent('All');
    setCategory('All');
    setPriceRange('all');
    setDurationFilter('all');
  };

  const handleQuickDestinationSearch = (city) => {
    handleResetFilters();
    setSearchQuery(city);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Navbar onOpenAuth={setAuthMode} />

      <main className="flex-1">
        <Hero />

        <Destinations
          destinations={filteredDestinations}
          totalCount={allDestinations.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          continent={continent}
          onContinentChange={setContinent}
          category={category}
          onCategoryChange={setCategory}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          durationFilter={durationFilter}
          onDurationChange={setDurationFilter}
          onResetFilters={handleResetFilters}
          onViewDetails={setSelectedDestination}
          onBookNow={setBookingItem}
        />

        <HolidayPackages onBookPackage={setBookingItem} />

        <WhyChooseUs />

        <Testimonials />

        <Newsletter />
      </main>

      <Footer onQuickDestinationSearch={handleQuickDestinationSearch} />

      <DestinationModal
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
        onBookNow={setBookingItem}
      />

      <BookingModal
        item={bookingItem}
        onClose={() => setBookingItem(null)}
      />

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={setAuthMode}
      />
    </div>
  );
}
