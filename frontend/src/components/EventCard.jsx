import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

const EventCard = ({ event }) => {
  if (!event) return null;

  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch (e) {
      return dateStr;
    }
  };

  const defaultImage = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#E4E2DC] shadow-sm card-hover-effect flex flex-col h-full animate-fade-in">
      {/* Image Container */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-[#0B1F3A]/5">
        <img
          src={event.image || defaultImage}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          onError={(e) => {
            e.target.src = defaultImage;
          }}
        />
        <div className="absolute top-3 left-3 bg-[#0B1F3A]/90 backdrop-blur-md text-[#C6A664] border border-[#C6A664]/30 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm">
          {event.category || 'General'}
        </div>

        {/* Seats Badge */}
        <div className="absolute top-3 right-3">
          {event.seatsAvailable > 0 ? (
            <span className="bg-[#2E7D5B]/90 text-white text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1 shadow-sm backdrop-blur-sm">
              <Users className="w-3 h-3" />
              {event.seatsAvailable} left
            </span>
          ) : (
            <span className="bg-[#B3413A] text-white text-xs px-2.5 py-1 rounded-full font-medium shadow-sm">
              Sold Out
            </span>
          )}
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
        <div>
          <h3 className="font-serif-heading text-xl font-bold text-[#0B1F3A] group-hover:text-[#C6A664] transition-colors duration-200 line-clamp-2 mb-2">
            {event.title}
          </h3>

          <p className="text-sm text-[#5B6478] line-clamp-2 mb-4 font-normal">
            {event.description}
          </p>

          {/* Details Metadata */}
          <div className="space-y-2 text-xs text-[#5B6478]">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#C6A664] shrink-0" />
              <span className="font-medium text-[#0B1F3A]">{formatDate(event.date)}</span>
              {event.time && <span className="text-gray-400 font-normal">• {event.time}</span>}
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C6A664] shrink-0" />
              <span className="truncate">{event.venue}</span>
            </div>
          </div>
        </div>

        {/* Footer info & CTA */}
        <div className="pt-4 border-t border-[#E4E2DC] flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#5B6478] block">Price</span>
            <span className="text-sm font-bold text-[#2E7D5B]">
              {event.price === 0 ? 'Free Entry' : `$${event.price}`}
            </span>
          </div>

          <Link
            to={`/events/${event._id}`}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B1F3A] text-white group-hover:bg-[#C6A664] group-hover:text-[#0B1F3A] font-semibold text-xs transition-all duration-200 shadow-sm"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
