import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, ArrowRight, Heart, Award, Shield } from 'lucide-react';
import EventCard from '../components/EventCard';

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch('/api/events');
        const data = await res.json();
        if (data.success) {
          setFeaturedEvents(data.data.slice(0, 6));
        } else {
          setError('Failed to load events');
        }
      } catch (err) {
        console.error('Error fetching featured events:', err);
        setError('Network error connecting to backend API');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="space-y-20 pb-24">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#0B1F3A] dark:bg-[#070D17] text-white py-24 md:py-32 border-b border-[#C6A664]/20">
        {/* Ambient Glow Effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C6A664]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#132C4F]/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C6A664]/15 border border-[#C6A664]/30 text-[#C6A664] text-xs font-semibold uppercase tracking-wider pulse-glow">
              <Sparkles className="w-4 h-4" />
              <span>Universal Event Management & RSVP Platform</span>
            </div>

            <h1 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white tracking-tight">
              Discover & Host <br />
              <span className="gold-gradient-text">Unforgettable Events</span>
            </h1>

            <p className="text-lg md:text-xl text-[#A9B0BE] leading-relaxed max-w-2xl font-light">
              From personal celebrations like weddings, birthday parties, and receptions to corporate summits, workshops, and expos — publish events and reserve your seat in seconds.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <Link
                to="/events"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#C6A664] text-[#0B1F3A] font-bold hover:bg-[#DFB96C] transition-all duration-200 shadow-lg hover:shadow-[#C6A664]/20 hover:scale-[1.02]"
              >
                <span>Explore All Events</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#about"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/20 hover:border-[#C6A664] text-white hover:text-[#C6A664] font-medium transition-all duration-200"
              >
                Learn About Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Stats Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-[#131E30] rounded-3xl p-8 md:p-12 border border-[#E4E2DC] dark:border-[#25324A] shadow-lg grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1.5 p-2 rounded-2xl hover:bg-[#0B1F3A]/5 dark:hover:bg-white/5 transition-colors">
            <span className="font-serif-heading text-3xl md:text-4xl font-bold text-[#0B1F3A] dark:text-[#C6A664]">500+</span>
            <p className="text-xs md:text-sm text-[#5B6478] dark:text-[#A9B0BE] font-medium">Events Published</p>
          </div>
          <div className="space-y-1.5 p-2 rounded-2xl hover:bg-[#0B1F3A]/5 dark:hover:bg-white/5 transition-colors">
            <span className="font-serif-heading text-3xl md:text-4xl font-bold text-[#0B1F3A] dark:text-[#C6A664]">50k+</span>
            <p className="text-xs md:text-sm text-[#5B6478] dark:text-[#A9B0BE] font-medium">Guest Registrations</p>
          </div>
          <div className="space-y-1.5 p-2 rounded-2xl hover:bg-[#0B1F3A]/5 dark:hover:bg-white/5 transition-colors">
            <span className="font-serif-heading text-3xl md:text-4xl font-bold text-[#0B1F3A] dark:text-[#C6A664]">99.8%</span>
            <p className="text-xs md:text-sm text-[#5B6478] dark:text-[#A9B0BE] font-medium">RSVP Satisfaction</p>
          </div>
          <div className="space-y-1.5 p-2 rounded-2xl hover:bg-[#0B1F3A]/5 dark:hover:bg-white/5 transition-colors">
            <span className="font-serif-heading text-3xl md:text-4xl font-bold text-[#0B1F3A] dark:text-[#C6A664]">24/7</span>
            <p className="text-xs md:text-sm text-[#5B6478] dark:text-[#A9B0BE] font-medium">Event Management</p>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[#E4E2DC] dark:border-[#25324A] pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C6A664] block mb-1">
              Curated Events
            </span>
            <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
              Featured Upcoming Events
            </h2>
          </div>
          <Link
            to="/events"
            className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] dark:text-[#C6A664] hover:text-[#C6A664] transition-colors"
          >
            <span>View All Events ({featuredEvents.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white dark:bg-[#131E30] h-96 rounded-2xl animate-pulse border border-[#E4E2DC] dark:border-[#25324A]" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-red-50 dark:bg-red-900/20 rounded-2xl text-red-600 dark:text-red-400 p-6 border border-red-200 dark:border-red-800/40">
            <p>{error}</p>
          </div>
        ) : featuredEvents.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-[#131E30] rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] p-8 space-y-4">
            <Calendar className="w-14 h-14 mx-auto text-[#C6A664]" />
            <h3 className="font-serif-heading text-2xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">No events scheduled currently</h3>
            <p className="text-sm text-[#5B6478] dark:text-[#A9B0BE] max-w-md mx-auto">Check back soon or log in as admin to publish new events.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* About Us Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-gradient-to-br from-[#0B1F3A] to-[#132C4F] dark:from-[#0D1829] dark:to-[#17263D] rounded-3xl p-8 md:p-16 text-white border border-[#C6A664]/30 shadow-2xl space-y-12 relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C6A664]">End-to-End Event Management</span>
            <h2 className="font-serif-heading text-3xl md:text-4xl font-bold leading-tight">
              Flexible Event Publishing & Guest RSVP Tracking
            </h2>
            <p className="text-[#A9B0BE] text-base md:text-lg leading-relaxed font-light">
              Emanager provides a complete solution for hosting any event type. Admins can create and edit custom event categories freely, while attendees enjoy 60-second seamless registration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 relative z-10">
            <div className="space-y-3 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#C6A664]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#C6A664]/20 flex items-center justify-center text-[#C6A664]">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-serif-heading text-xl font-semibold text-white">Personal & Family Events</h3>
              <p className="text-xs text-[#A9B0BE] leading-relaxed">
                Effortless guest registration for weddings, birthday parties, receptions, baby showers, and anniversaries.
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#C6A664]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#C6A664]/20 flex items-center justify-center text-[#C6A664]">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif-heading text-xl font-semibold text-white">Corporate & Technical Expos</h3>
              <p className="text-xs text-[#A9B0BE] leading-relaxed">
                Streamlined ticket management for conferences, seminars, masterclasses, and product launches.
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#C6A664]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#C6A664]/20 flex items-center justify-center text-[#C6A664]">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-serif-heading text-xl font-semibold text-white">Real-Time Seat Control</h3>
              <p className="text-xs text-[#A9B0BE] leading-relaxed">
                Automated seat capacity tracking prevents overbooking and guarantees attendee verification.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
