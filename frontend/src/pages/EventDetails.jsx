import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Share2,
  Ticket,
  Printer,
  Sparkles
} from 'lucide-react';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    ticketCount: 1
  });

  const [validationErrors, setValidationErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(null);
  const [formError, setFormError] = useState(null);

  const fetchEventDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/events/${id}`);
      const data = await res.json();
      if (data.success) {
        setEvent(data.data);
      } else {
        setError(data.error || 'Event not found');
      }
    } catch (err) {
      console.error('Error fetching event details:', err);
      setError('Could not connect to backend server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (validationErrors[name]) {
      setValidationErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\d\s()+-]{7,20}$/;

    if (!formData.name.trim()) {
      errors.name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address (e.g. name@domain.com)';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number (at least 7 digits)';
    }

    const tickets = Number(formData.ticketCount);
    if (!formData.ticketCount || isNaN(tickets) || tickets < 1) {
      errors.ticketCount = 'You must reserve at least 1 ticket';
    } else if (event && tickets > event.seatsAvailable) {
      errors.ticketCount = `Only ${event.seatsAvailable} seats available`;
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRegistrationSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    setRegistrationSuccess(null);

    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: id,
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          ticketCount: Number(formData.ticketCount)
        })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setRegistrationSuccess(data);
        fetchEventDetails();
        setFormData({ name: '', email: '', phone: '', ticketCount: 1 });
        setValidationErrors({});
      } else {
        setFormError(data.error || 'Registration failed. Please check inputs.');
      }
    } catch (err) {
      console.error('Registration submission error:', err);
      setFormError('Network error submitting registration');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const defaultImage = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80';

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-8 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4" />
        <div className="h-96 bg-gray-200 rounded-3xl" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto" />
        <h2 className="font-serif-heading text-3xl font-bold text-[#0B1F3A]">
          {error || 'Event Not Found'}
        </h2>
        <p className="text-sm text-[#5B6478]">
          The event you are looking for might have been deleted or the link is invalid.
        </p>
        <Link
          to="/events"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B1F3A] text-white font-semibold rounded-xl text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Events</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-medium text-[#5B6478]">
        <Link to="/" className="hover:text-[#C6A664]">Home</Link>
        <span>/</span>
        <Link to="/events" className="hover:text-[#C6A664]">Events</Link>
        <span>/</span>
        <span className="text-[#0B1F3A] truncate max-w-xs">{event.title}</span>
      </div>

      {/* Main Grid: Details Left, Registration Form Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Left Column: Event Media & Information */}
        <div className="lg:col-span-2 space-y-8">
          {/* Banner Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-lg h-72 sm:h-96 bg-[#0B1F3A]/5 border border-[#E4E2DC]">
            <img
              src={event.image || defaultImage}
              alt={event.title}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = defaultImage; }}
            />
            <div className="absolute top-4 left-4 bg-[#0B1F3A]/90 backdrop-blur-md text-[#C6A664] border border-[#C6A664]/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              {event.category}
            </div>
          </div>

          {/* Header Info */}
          <div className="space-y-4">
            <h1 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B1F3A] leading-tight">
              {event.title}
            </h1>

            {/* Quick Metadata Pill Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-[#E4E2DC] flex items-center gap-3 shadow-sm">
                <div className="p-2.5 rounded-xl bg-[#C6A664]/15 text-[#C6A664]">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#5B6478] block">Date</span>
                  <span className="text-sm font-semibold text-[#0B1F3A]">{formatDate(event.date)}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E4E2DC] flex items-center gap-3 shadow-sm">
                <div className="p-2.5 rounded-xl bg-[#C6A664]/15 text-[#C6A664]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#5B6478] block">Time</span>
                  <span className="text-sm font-semibold text-[#0B1F3A]">{event.time}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E4E2DC] flex items-center gap-3 shadow-sm">
                <div className="p-2.5 rounded-xl bg-[#C6A664]/15 text-[#C6A664]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="truncate">
                  <span className="text-[11px] uppercase tracking-wider text-[#5B6478] block">Venue</span>
                  <span className="text-sm font-semibold text-[#0B1F3A] truncate block">{event.venue}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-8 rounded-3xl border border-[#E4E2DC] shadow-sm space-y-4">
            <h3 className="font-serif-heading text-2xl font-bold text-[#0B1F3A]">
              About This Event
            </h3>
            <div className="text-base text-[#5B6478] leading-relaxed whitespace-pre-line">
              {event.description}
            </div>
          </div>

          {/* Organizer Info */}
          <div className="p-6 rounded-2xl bg-[#0B1F3A]/5 border border-[#E4E2DC] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] flex items-center justify-center text-[#C6A664] font-serif-heading font-bold text-lg shadow-sm">
                E
              </div>
              <div>
                <span className="text-xs text-[#5B6478] block">Organized By</span>
                <span className="text-sm font-semibold text-[#0B1F3A]">Emanager Events Team</span>
              </div>
            </div>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: event.title, url: window.location.href });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Event link copied to clipboard!');
                }
              }}
              className="p-2.5 rounded-xl border border-[#E4E2DC] hover:border-[#C6A664] text-[#5B6478] hover:text-[#C6A664] transition-colors"
              title="Share Event"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Sticky Registration Card & Form */}
        <div className="lg:col-span-1 lg:sticky lg:top-28 space-y-6">
          <div id="register" className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E4E2DC] shadow-xl space-y-6">
            <div className="border-b border-[#E4E2DC] pb-6 flex justify-between items-end">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#5B6478] block">Ticket Price</span>
                <span className="text-3xl font-bold text-[#0B1F3A]">
                  {event.price === 0 ? <span className="text-[#2E7D5B]">Free</span> : `$${event.price}`}
                </span>
              </div>

              <div className="text-right">
                <span className="text-xs uppercase tracking-wider text-[#5B6478] block">Availability</span>
                {event.seatsAvailable > 0 ? (
                  <span className="text-xs font-semibold text-[#2E7D5B] flex items-center justify-end gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {event.seatsAvailable} seats left
                  </span>
                ) : (
                  <span className="text-xs font-bold text-[#B3413A]">Sold Out</span>
                )}
              </div>
            </div>

            {/* Registration Success Confirmation Card */}
            {registrationSuccess ? (
              <div className="bg-gradient-to-br from-[#2E7D5B]/15 to-[#2E7D5B]/5 border border-[#2E7D5B]/30 rounded-2xl p-6 text-center space-y-4 shadow-sm animate-fadeIn">
                <div className="w-14 h-14 rounded-full bg-[#2E7D5B] text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-serif-heading text-xl font-bold text-[#0B1F3A]">
                    Registration Confirmed!
                  </h4>
                  <p className="text-xs text-[#5B6478] mt-1">
                    Thank you, <strong className="text-[#0B1F3A]">{registrationSuccess.data.registration.name}</strong>. Your ticket has been issued.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl text-xs space-y-2 border border-[#E4E2DC] text-left">
                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-500">Event:</span>
                    <span className="font-semibold text-[#0B1F3A] truncate max-w-[150px]">{event.title}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-500">Reserved Tickets:</span>
                    <span className="font-bold text-[#2E7D5B]">{registrationSuccess.data.registration.ticketCount}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-500">Attendee Email:</span>
                    <span className="font-medium text-[#0B1F3A] truncate max-w-[150px]">{registrationSuccess.data.registration.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Phone:</span>
                    <span className="font-medium text-[#0B1F3A]">{registrationSuccess.data.registration.phone}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={() => window.print()}
                    className="w-full py-2.5 bg-white text-[#0B1F3A] border border-[#E4E2DC] hover:border-[#C6A664] font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#C6A664]" />
                    <span>Print Confirmation Pass</span>
                  </button>

                  <button
                    onClick={() => setRegistrationSuccess(null)}
                    className="w-full py-2.5 bg-[#0B1F3A] text-white font-semibold text-xs rounded-xl shadow-sm hover:opacity-90 transition-opacity"
                  >
                    Book Additional Tickets
                  </button>
                </div>
              </div>
            ) : (
              /* Registration Form */
              <form onSubmit={handleRegistrationSubmit} className="space-y-4" noValidate>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-heading text-xl font-bold text-[#0B1F3A]">
                    Register for Event
                  </h3>
                  <Sparkles className="w-4 h-4 text-[#C6A664]" />
                </div>

                {formError && (
                  <div className="p-3.5 rounded-xl bg-red-50 text-red-600 text-xs flex items-start gap-2 border border-red-200">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                {/* Name Input */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B6478] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Satakshi Soni"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-[#FAF9F6] text-[#0B1F3A] text-sm focus:outline-none transition-colors ${
                      validationErrors.name
                        ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                        : 'border-[#E4E2DC] focus:border-[#C6A664] focus:ring-1 focus:ring-[#C6A664]'
                    }`}
                  />
                  {validationErrors.name && (
                    <p className="text-[11px] text-red-500 mt-1 font-medium">{validationErrors.name}</p>
                  )}
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B6478] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-[#FAF9F6] text-[#0B1F3A] text-sm focus:outline-none transition-colors ${
                      validationErrors.email
                        ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                        : 'border-[#E4E2DC] focus:border-[#C6A664] focus:ring-1 focus:ring-[#C6A664]'
                    }`}
                  />
                  {validationErrors.email && (
                    <p className="text-[11px] text-red-500 mt-1 font-medium">{validationErrors.email}</p>
                  )}
                </div>

                {/* Phone Input */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B6478] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-[#FAF9F6] text-[#0B1F3A] text-sm focus:outline-none transition-colors ${
                      validationErrors.phone
                        ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                        : 'border-[#E4E2DC] focus:border-[#C6A664] focus:ring-1 focus:ring-[#C6A664]'
                    }`}
                  />
                  {validationErrors.phone && (
                    <p className="text-[11px] text-red-500 mt-1 font-medium">{validationErrors.phone}</p>
                  )}
                </div>

                {/* Ticket Count Input */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B6478] mb-1">
                    Number of Tickets *
                  </label>
                  <input
                    type="number"
                    name="ticketCount"
                    min="1"
                    max={event.seatsAvailable || 1}
                    value={formData.ticketCount}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-[#FAF9F6] text-[#0B1F3A] text-sm focus:outline-none transition-colors ${
                      validationErrors.ticketCount
                        ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                        : 'border-[#E4E2DC] focus:border-[#C6A664] focus:ring-1 focus:ring-[#C6A664]'
                    }`}
                  />
                  {validationErrors.ticketCount && (
                    <p className="text-[11px] text-red-500 mt-1 font-medium">{validationErrors.ticketCount}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting || event.seatsAvailable === 0}
                  className="w-full py-4 rounded-xl bg-[#0B1F3A] text-white font-bold text-sm hover:bg-[#132C4F] transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
                >
                  <Ticket className="w-4 h-4" />
                  <span>{submitting ? 'Processing Booking...' : event.seatsAvailable === 0 ? 'Sold Out' : 'Confirm Registration'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
