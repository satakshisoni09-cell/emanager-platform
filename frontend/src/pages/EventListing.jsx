import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, Calendar, RefreshCw } from 'lucide-react';
import EventCard from '../components/EventCard';

const PRESET_CATEGORIES = [
  'All',
  'Wedding',
  'Birthday Party',
  'Workshops',
  'Technology',
  'Corporate',
  'Anniversary',
  'Baby Shower',
  'Entertainment'
];

const EventListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [events, setEvents] = useState([]);
  const [allCategories, setAllCategories] = useState(PRESET_CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('date-asc');

  // Fetch all events to dynamically merge any custom admin categories with preset ones
  useEffect(() => {
    const fetchDynamicCategories = async () => {
      try {
        const res = await fetch('/api/events');
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          const dbCategories = data.data.map((e) => e.category).filter(Boolean);
          const combined = Array.from(new Set([...PRESET_CATEGORIES, ...dbCategories]));
          setAllCategories(combined);
        }
      } catch (err) {
        console.error('Failed to extract dynamic categories:', err);
      }
    };

    fetchDynamicCategories();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = '/api/events?';
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.append('search', searchQuery.trim());
      if (selectedCategory && selectedCategory !== 'All') params.append('category', selectedCategory);

      url += params.toString();

      const res = await fetch(url);
      const data = await res.json();

      if (data.success) {
        setEvents(data.data);
      } else {
        setError(data.error || 'Failed to fetch events');
      }
    } catch (err) {
      console.error('Error fetching events:', err);
      setError('Could not connect to backend server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [selectedCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  // Client-side sorting
  const sortedEvents = [...events].sort((a, b) => {
    if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'title-asc') return a.title.localeCompare(b.title);
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C6A664]">Personal & Professional Events</span>
        <h1 className="font-serif-heading text-4xl sm:text-5xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
          Discover Events
        </h1>
        <p className="text-base text-[#5B6478] dark:text-[#A9B0BE] max-w-2xl">
          Browse upcoming events across all categories — from weddings, birthday parties, and receptions to workshops, tech expos, and corporate masterclasses.
        </p>
      </div>

      {/* Search Bar & Controls */}
      <div className="bg-white dark:bg-[#131E30] rounded-2xl p-6 border border-[#E4E2DC] dark:border-[#25324A] shadow-sm space-y-6">
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6478] dark:text-[#A9B0BE]" />
            <input
              type="text"
              placeholder="Search by event title, category, venue, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] placeholder-[#5B6478] dark:placeholder-[#A9B0BE] focus:outline-none focus:border-[#C6A664] focus:ring-1 focus:ring-[#C6A664] text-sm"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-6 py-3.5 bg-[#0B1F3A] dark:bg-[#C6A664] text-white dark:text-[#0B1F3A] font-semibold text-sm rounded-xl hover:bg-[#132C4F] dark:hover:bg-[#DFB96C] transition-colors shadow-sm shrink-0"
            >
              Search
            </button>

            {/* Sort Select */}
            <div className="relative shrink-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-[#FAF9F6] dark:bg-[#0A1220] border border-[#E4E2DC] dark:border-[#25324A] text-[#0B1F3A] dark:text-[#F4F2EC] px-4 py-3.5 pr-10 rounded-xl text-sm font-medium focus:outline-none focus:border-[#C6A664]"
              >
                <option value="date-asc">Earliest Date</option>
                <option value="date-desc">Latest Date</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="title-asc">Title: A-Z</option>
              </select>
              <SlidersHorizontal className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#5B6478] dark:text-[#A9B0BE]" />
            </div>
          </div>
        </form>

        {/* Dynamic Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-t border-[#E4E2DC]/50 dark:border-[#25324A]/50 pt-4">
          <Filter className="w-4 h-4 text-[#C6A664] shrink-0 mr-1" />
          <span className="text-xs font-semibold uppercase text-[#5B6478] dark:text-[#A9B0BE] mr-2 shrink-0">
            Categories:
          </span>
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#0B1F3A] dark:bg-[#C6A664] text-white dark:text-[#0B1F3A] font-semibold shadow-sm'
                  : 'bg-[#FAF9F6] dark:bg-[#0A1220] text-[#5B6478] dark:text-[#A9B0BE] border border-[#E4E2DC] dark:border-[#25324A] hover:border-[#C6A664]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid / Loading / Empty */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white dark:bg-[#131E30] h-96 rounded-2xl animate-pulse border border-[#E4E2DC] dark:border-[#25324A]" />
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-12 bg-red-50 dark:bg-red-900/20 rounded-2xl text-red-600 dark:text-red-400 p-6 border border-red-200 dark:border-red-800/40">
          <p className="font-semibold mb-2">{error}</p>
          <button
            onClick={fetchEvents}
            className="px-4 py-2 bg-red-600 text-white text-xs rounded-xl hover:bg-red-700 inline-flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry Connection</span>
          </button>
        </div>
      ) : sortedEvents.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-[#131E30] rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] p-8 space-y-4">
          <Calendar className="w-14 h-14 mx-auto text-[#C6A664]" />
          <h3 className="font-serif-heading text-2xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">No events found</h3>
          <p className="text-sm text-[#5B6478] dark:text-[#A9B0BE] max-w-md mx-auto">
            We couldn't find any events matching "{searchQuery || selectedCategory}". Try clearing your filters or search keywords.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              handleCategorySelect('All');
            }}
            className="px-6 py-2.5 bg-[#0B1F3A] dark:bg-[#C6A664] text-white dark:text-[#0B1F3A] font-medium text-xs rounded-xl"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs text-[#5B6478] dark:text-[#A9B0BE]">
            <span>Showing {sortedEvents.length} events</span>
            <span>Sorted by: {sortBy.replace('-', ' ')}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default EventListing;
