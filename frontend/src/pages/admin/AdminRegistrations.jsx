import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Users,
  Calendar,
  Download,
  Search,
  MapPin,
  Mail,
  Phone,
  Ticket,
  AlertCircle,
  Loader2,
  ArrowLeft
} from 'lucide-react';

const AdminRegistrations = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialEventId = searchParams.get('eventId') || '';

  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(initialEventId);
  const [registrationsData, setRegistrationsData] = useState(null);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadingRegistrations, setLoadingRegistrations] = useState(false);
  const [error, setError] = useState(null);
  const [filterQuery, setFilterQuery] = useState('');

  // Fetch all events for dropdown selector
  useEffect(() => {
    const fetchEventsList = async () => {
      setLoadingEvents(true);
      try {
        const res = await fetch('/api/events');
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setEvents(data.data);
          // If no eventId selected yet, auto-select first event
          if (!selectedEventId && data.data.length > 0) {
            setSelectedEventId(data.data[0]._id);
          }
        }
      } catch (err) {
        console.error('Error loading events dropdown:', err);
      } finally {
        setLoadingEvents(false);
      }
    };

    fetchEventsList();
  }, []);

  // Fetch registrations whenever selectedEventId changes
  useEffect(() => {
    if (!selectedEventId) return;

    const fetchRegistrations = async () => {
      setLoadingRegistrations(true);
      setError(null);
      try {
        const res = await fetch(`/api/registrations/${selectedEventId}`);
        const data = await res.json();
        if (data.success) {
          setRegistrationsData(data);
        } else {
          setError(data.error || 'Failed to fetch registrations');
          setRegistrationsData(null);
        }
      } catch (err) {
        console.error('Error fetching registrations:', err);
        setError('Network error connecting to backend API');
        setRegistrationsData(null);
      } finally {
        setLoadingRegistrations(false);
      }
    };

    fetchRegistrations();
  }, [selectedEventId]);

  const handleEventChange = (e) => {
    const id = e.target.value;
    setSelectedEventId(id);
    setSearchParams({ eventId: id });
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    if (!registrationsData || !registrationsData.data || registrationsData.data.length === 0) {
      alert('No registrations available to export');
      return;
    }

    const headers = ['Attendee Name', 'Email', 'Phone', 'Ticket Count', 'Registered At'];
    const rows = registrationsData.data.map((r) => [
      `"${r.name.replace(/"/g, '""')}"`,
      `"${r.email}"`,
      `"${r.phone}"`,
      r.ticketCount,
      `"${new Date(r.registeredAt).toLocaleString()}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `registrations_${registrationsData.event.title.replace(/\s+/g, '_')}_${Date.now()}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredRegistrations = (registrationsData?.data || []).filter((r) => {
    const term = filterQuery.toLowerCase();
    return (
      r.name.toLowerCase().includes(term) ||
      r.email.toLowerCase().includes(term) ||
      r.phone.toLowerCase().includes(term)
    );
  });

  const totalTicketsBooked = (registrationsData?.data || []).reduce(
    (acc, curr) => acc + (curr.ticketCount || 1),
    0
  );

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#E4E2DC] dark:border-[#25324A] pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#C6A664] block mb-1">
            Admin Guest Management
          </span>
          <h1 className="font-serif-heading text-3xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
            Event Registrations View
          </h1>
        </div>

        <button
          onClick={handleExportCSV}
          disabled={!registrationsData || filteredRegistrations.length === 0}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2E7D5B] dark:bg-[#4CAF82] text-white font-bold text-xs hover:opacity-90 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download className="w-4 h-4" />
          <span>Export Attendees as CSV</span>
        </button>
      </div>

      {/* Selector & Event Stats Box */}
      <div className="bg-white dark:bg-[#131E30] rounded-3xl p-6 sm:p-8 border border-[#E4E2DC] dark:border-[#25324A] shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="w-full md:w-1/2 space-y-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE]">
              Select Event to Inspect *
            </label>
            <select
              value={selectedEventId}
              onChange={handleEventChange}
              disabled={loadingEvents}
              className="w-full bg-[#FAF9F6] dark:bg-[#0A1220] border border-[#E4E2DC] dark:border-[#25324A] text-[#0B1F3A] dark:text-[#F4F2EC] px-4 py-3 rounded-xl text-sm font-medium focus:outline-none focus:border-[#C6A664]"
            >
              {events.length === 0 ? (
                <option value="">No events published yet</option>
              ) : (
                events.map((e) => (
                  <option key={e._id} value={e._id}>
                    {e.title} ({new Date(e.date).toLocaleDateString()})
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Event Summary Card */}
          {registrationsData?.event && (
            <div className="flex flex-wrap gap-4 text-xs font-medium">
              <div className="p-3.5 rounded-2xl bg-[#0B1F3A]/5 dark:bg-white/5 border border-[#E4E2DC] dark:border-[#25324A]">
                <span className="text-[#5B6478] dark:text-[#A9B0BE] block">Total Registered</span>
                <span className="text-lg font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
                  {registrationsData.count} guests ({totalTicketsBooked} tickets)
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0B1F3A]/5 dark:bg-white/5 border border-[#E4E2DC] dark:border-[#25324A]">
                <span className="text-[#5B6478] dark:text-[#A9B0BE] block">Seats Remaining</span>
                <span className="text-lg font-bold text-[#2E7D5B] dark:text-[#4CAF82]">
                  {registrationsData.event.seatsAvailable} seats
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Filter Input */}
        <div className="relative pt-2">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6478] dark:text-[#A9B0BE]" />
          <input
            type="text"
            placeholder="Search attendee by name, email, or phone number..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-xs focus:outline-none focus:border-[#C6A664]"
          />
        </div>
      </div>

      {/* Registrations List Table */}
      {loadingRegistrations ? (
        <div className="flex flex-col items-center justify-center py-16 space-y-3">
          <Loader2 className="w-8 h-8 text-[#C6A664] animate-spin" />
          <p className="text-xs text-[#5B6478] dark:text-[#A9B0BE]">Fetching attendee registrations...</p>
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-2xl border border-red-200">
          <p>{error}</p>
        </div>
      ) : !registrationsData || filteredRegistrations.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-[#131E30] rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] p-8 space-y-3">
          <Users className="w-12 h-12 mx-auto text-[#C6A664]" />
          <h3 className="font-serif-heading text-xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
            No registrations found
          </h3>
          <p className="text-xs text-[#5B6478] dark:text-[#A9B0BE]">
            No attendees have registered for this event yet, or no records match your search filter.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#131E30] rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4E2DC] dark:border-[#25324A] bg-[#0B1F3A]/5 dark:bg-[#070D17]/50 text-xs font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE]">
                  <th className="p-4 pl-6">Attendee Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Tickets</th>
                  <th className="p-4 pr-6">Registration Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E2DC] dark:divide-[#25324A] text-xs">
                {filteredRegistrations.map((reg) => (
                  <tr key={reg._id} className="hover:bg-[#0B1F3A]/5 dark:hover:bg-white/5 transition-colors">
                    <td className="p-4 pl-6 font-semibold text-[#0B1F3A] dark:text-[#F4F2EC]">
                      {reg.name}
                    </td>

                    <td className="p-4 text-[#5B6478] dark:text-[#A9B0BE]">
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#C6A664]" />
                        <span>{reg.email}</span>
                      </div>
                    </td>

                    <td className="p-4 text-[#5B6478] dark:text-[#A9B0BE]">
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#C6A664]" />
                        <span>{reg.phone}</span>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full bg-[#0B1F3A]/10 dark:bg-white/10 text-[#0B1F3A] dark:text-[#F4F2EC] font-bold text-[11px] inline-flex items-center gap-1">
                        <Ticket className="w-3 h-3 text-[#C6A664]" />
                        {reg.ticketCount} {reg.ticketCount === 1 ? 'ticket' : 'tickets'}
                      </span>
                    </td>

                    <td className="p-4 pr-6 text-[#5B6478] dark:text-[#A9B0BE]">
                      {new Date(reg.registeredAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRegistrations;
