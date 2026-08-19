import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Plus,
  Edit,
  Trash2,
  Users,
  Search,
  MapPin,
  Clock,
  Tag,
  DollarSign,
  AlertCircle,
  X,
  Check,
  Loader2
} from 'lucide-react';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null); // null for Create, event object for Edit

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    category: '',
    price: 0,
    seatsAvailable: 50,
    image: ''
  });

  const [formSubmitting, setFormSubmitting] = useState(false);
  const [modalError, setModalError] = useState('');

  // Delete State
  const [deletingId, setDeletingId] = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/events');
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
  }, []);

  const openCreateModal = () => {
    setEditingEvent(null);
    setFormData({
      title: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      time: '10:00 AM',
      venue: '',
      category: 'Wedding',
      price: 0,
      seatsAvailable: 50,
      image: ''
    });
    setModalError('');
    setIsModalOpen(true);
  };

  const openEditModal = (event) => {
    setEditingEvent(event);
    const dateObj = new Date(event.date);
    const dateStr = !isNaN(dateObj) ? dateObj.toISOString().split('T')[0] : '';

    setFormData({
      title: event.title || '',
      description: event.description || '',
      date: dateStr,
      time: event.time || '',
      venue: event.venue || '',
      category: event.category || '',
      price: event.price || 0,
      seatsAvailable: event.seatsAvailable || 0,
      image: event.image || ''
    });
    setModalError('');
    setIsModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setModalError('');

    if (!formData.title.trim() || !formData.description.trim() || !formData.venue.trim() || !formData.category.trim()) {
      setModalError('Please fill in all required fields (Title, Description, Venue, Category).');
      return;
    }

    setFormSubmitting(true);

    try {
      const url = editingEvent ? `/api/events/${editingEvent._id}` : '/api/events';
      const method = editingEvent ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          seatsAvailable: Number(formData.seatsAvailable)
        })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsModalOpen(false);
        fetchEvents();
      } else {
        setModalError(data.error || (data.details ? data.details.join(', ') : 'Save failed'));
      }
    } catch (err) {
      console.error('Save event error:', err);
      setModalError('Network error saving event');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      return;
    }

    setDeletingId(id);
    try {
      const res = await fetch(`/api/events/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();

      if (res.ok && data.success) {
        fetchEvents();
      } else {
        alert(data.error || 'Failed to delete event');
      }
    } catch (err) {
      console.error('Delete event error:', err);
      alert('Network error deleting event');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredEvents = events.filter((e) => {
    const term = searchTerm.toLowerCase();
    return (
      e.title.toLowerCase().includes(term) ||
      e.venue.toLowerCase().includes(term) ||
      e.category.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-8">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#E4E2DC] dark:border-[#25324A] pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#C6A664] block mb-1">
            Admin Management
          </span>
          <h1 className="font-serif-heading text-3xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
            Events Manager ({events.length})
          </h1>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B1F3A] dark:bg-[#C6A664] text-white dark:text-[#0B1F3A] font-bold text-xs hover:bg-[#132C4F] dark:hover:bg-[#DFB96C] transition-all shadow-md hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Event</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6478] dark:text-[#A9B0BE]" />
        <input
          type="text"
          placeholder="Filter events by title, category, or venue..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-2xl border border-[#E4E2DC] dark:border-[#25324A] bg-white dark:bg-[#131E30] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664]"
        />
      </div>

      {/* Events Table / List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-24 bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-2xl border border-red-200">
          <p>{error}</p>
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-[#131E30] rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] p-8 space-y-4">
          <Calendar className="w-12 h-12 mx-auto text-[#C6A664]" />
          <h3 className="font-serif-heading text-xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">No events found</h3>
          <p className="text-xs text-[#5B6478] dark:text-[#A9B0BE]">Click "Create New Event" above to publish your first event.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#131E30] rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4E2DC] dark:border-[#25324A] bg-[#0B1F3A]/5 dark:bg-[#070D17]/50 text-xs font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE]">
                  <th className="p-4 pl-6">Event Details</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Date & Time</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Seats Left</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E2DC] dark:divide-[#25324A] text-xs">
                {filteredEvents.map((event) => (
                  <tr key={event._id} className="hover:bg-[#0B1F3A]/5 dark:hover:bg-white/5 transition-colors">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=200'}
                          alt={event.title}
                          className="w-12 h-12 rounded-xl object-cover border border-[#E4E2DC] dark:border-[#25324A] shrink-0"
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=200'; }}
                        />
                        <div>
                          <span className="font-semibold text-sm text-[#0B1F3A] dark:text-[#F4F2EC] line-clamp-1 block">
                            {event.title}
                          </span>
                          <span className="text-[#5B6478] dark:text-[#A9B0BE] flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-[#C6A664]" />
                            <span className="truncate max-w-[180px]">{event.venue}</span>
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full bg-[#C6A664]/15 text-[#C6A664] border border-[#C6A664]/30 font-semibold text-[11px]">
                        {event.category}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="space-y-0.5 text-[#0B1F3A] dark:text-[#F4F2EC]">
                        <p className="font-medium">{new Date(event.date).toLocaleDateString()}</p>
                        <p className="text-[11px] text-[#5B6478] dark:text-[#A9B0BE]">{event.time}</p>
                      </div>
                    </td>

                    <td className="p-4 font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
                      {event.price === 0 ? <span className="text-green-600 dark:text-green-400">Free</span> : `$${event.price}`}
                    </td>

                    <td className="p-4 font-semibold text-[#0B1F3A] dark:text-[#F4F2EC]">
                      {event.seatsAvailable > 0 ? (
                        <span className="text-green-600 dark:text-green-400">{event.seatsAvailable} seats</span>
                      ) : (
                        <span className="text-red-500 font-bold">Sold Out</span>
                      )}
                    </td>

                    <td className="p-4 pr-6 text-right space-x-2">
                      <Link
                        to={`/admin/registrations?eventId=${event._id}`}
                        className="p-2 rounded-lg border border-[#E4E2DC] dark:border-[#25324A] hover:border-[#C6A664] text-[#5B6478] dark:text-[#A9B0BE] hover:text-[#C6A664] inline-flex items-center gap-1 text-[11px] font-medium"
                        title="View Guest Registrations"
                      >
                        <Users className="w-3.5 h-3.5" />
                        <span>Guests</span>
                      </Link>

                      <button
                        onClick={() => openEditModal(event)}
                        className="p-2 rounded-lg border border-[#E4E2DC] dark:border-[#25324A] hover:border-[#C6A664] text-[#0B1F3A] dark:text-[#F4F2EC] hover:text-[#C6A664] inline-flex"
                        title="Edit Event"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDelete(event._id)}
                        disabled={deletingId === event._id}
                        className="p-2 rounded-lg border border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/30 text-red-500 inline-flex"
                        title="Delete Event"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white dark:bg-[#131E30] rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] shadow-2xl w-full max-w-2xl p-6 sm:p-8 space-y-6 my-8">
            <div className="flex justify-between items-center border-b border-[#E4E2DC] dark:border-[#25324A] pb-4">
              <h2 className="font-serif-heading text-2xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
                {editingEvent ? 'Edit Event' : 'Create New Event'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalError && (
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs border border-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{modalError}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    placeholder="e.g. Royal Wedding Gala or Tech Summit 2026"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664]"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1">
                    Category (Free-text) *
                  </label>
                  <input
                    type="text"
                    name="category"
                    required
                    placeholder="e.g. Wedding, Birthday Party, Seminar"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664]"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1">
                    Venue Location *
                  </label>
                  <input
                    type="text"
                    name="venue"
                    required
                    placeholder="e.g. Taj Palace, Delhi or Convention Center"
                    value={formData.venue}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664]"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1">
                    Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664]"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1">
                    Time *
                  </label>
                  <input
                    type="text"
                    name="time"
                    required
                    placeholder="e.g. 06:00 PM or 10:00 AM"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664]"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1">
                    Ticket Price ($) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    min="0"
                    required
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664]"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1">
                    Seats Available *
                  </label>
                  <input
                    type="number"
                    name="seatsAvailable"
                    min="0"
                    required
                    value={formData.seatsAvailable}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1">
                    Image URL (Optional)
                  </label>
                  <input
                    type="url"
                    name="image"
                    placeholder="https://images.unsplash.com/..."
                    value={formData.image}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1">
                    Event Description *
                  </label>
                  <textarea
                    name="description"
                    rows="3"
                    required
                    placeholder="Provide full event details and schedule..."
                    value={formData.description}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E4E2DC] dark:border-[#25324A] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] text-[#0B1F3A] dark:text-[#F4F2EC] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-[#0B1F3A] dark:bg-[#C6A664] text-white dark:text-[#0B1F3A] font-bold flex items-center gap-2 disabled:opacity-50"
                >
                  {formSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{editingEvent ? 'Save Changes' : 'Publish Event'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEvents;
