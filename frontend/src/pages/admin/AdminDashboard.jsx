import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signOut, useSession } from '../../lib/auth-client';
import {
  ShieldCheck,
  LogOut,
  Calendar,
  Users,
  PlusCircle,
  TrendingUp,
  Ticket,
  MapPin,
  ArrowRight
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { data: session } = useSession();

  const [stats, setStats] = useState({
    totalEvents: 0,
    totalRegistrations: 0,
    upcomingEvents: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const res = await fetch('/api/events');
        const data = await res.json();
        if (data.success) {
          const eventsList = data.data || [];
          setStats({
            totalEvents: eventsList.length,
            totalRegistrations: eventsList.reduce((acc, curr) => acc + (curr.totalBooked || 0), 0),
            upcomingEvents: eventsList.filter((e) => new Date(e.date) >= new Date()).length
          });
        }
      } catch (err) {
        console.error('Error fetching admin dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/admin/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const user = session?.user || { name: 'Admin Staff', email: 'admin@eventmanager.com' };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Top Header Bar */}
      <div className="bg-white dark:bg-[#131E30] p-6 sm:p-8 rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#0B1F3A] dark:bg-[#C6A664] text-[#C6A664] dark:text-[#0B1F3A] flex items-center justify-center font-bold text-2xl font-serif-heading shadow-md shrink-0">
            {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C6A664]/15 text-[#C6A664] text-[10px] font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified Admin</span>
            </div>
            <h1 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
              Welcome, {user.name}
            </h1>
            <p className="text-xs text-[#5B6478] dark:text-[#A9B0BE]">{user.email}</p>
          </div>
        </div>

        {/* Logout Option */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/40 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 dark:hover:text-white font-semibold text-xs transition-all duration-200 shadow-sm"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>

      {/* Overview Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-[#131E30] p-6 rounded-2xl border border-[#E4E2DC] dark:border-[#25324A] shadow-sm space-y-2">
          <div className="flex justify-between items-center text-[#5B6478] dark:text-[#A9B0BE]">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Events</span>
            <div className="p-2 rounded-xl bg-[#0B1F3A]/5 dark:bg-[#C6A664]/15 text-[#C6A664]">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <span className="font-serif-heading text-3xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC] block">
            {stats.totalEvents}
          </span>
          <span className="text-xs text-green-600 dark:text-green-400 font-medium">Published on site</span>
        </div>

        <div className="bg-white dark:bg-[#131E30] p-6 rounded-2xl border border-[#E4E2DC] dark:border-[#25324A] shadow-sm space-y-2">
          <div className="flex justify-between items-center text-[#5B6478] dark:text-[#A9B0BE]">
            <span className="text-xs font-semibold uppercase tracking-wider">Upcoming Events</span>
            <div className="p-2 rounded-xl bg-[#0B1F3A]/5 dark:bg-[#C6A664]/15 text-[#C6A664]">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <span className="font-serif-heading text-3xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC] block">
            {stats.upcomingEvents}
          </span>
          <span className="text-xs text-[#5B6478] dark:text-[#A9B0BE]">Scheduled date &gt;= Today</span>
        </div>

        <div className="bg-white dark:bg-[#131E30] p-6 rounded-2xl border border-[#E4E2DC] dark:border-[#25324A] shadow-sm space-y-2">
          <div className="flex justify-between items-center text-[#5B6478] dark:text-[#A9B0BE]">
            <span className="text-xs font-semibold uppercase tracking-wider">Status Check</span>
            <div className="p-2 rounded-xl bg-[#0B1F3A]/5 dark:bg-[#C6A664]/15 text-[#C6A664]">
              <Ticket className="w-5 h-5" />
            </div>
          </div>
          <span className="font-serif-heading text-3xl font-bold text-[#2E7D5B] dark:text-[#4CAF82] block">
            Active
          </span>
          <span className="text-xs text-[#5B6478] dark:text-[#A9B0BE]">Better Auth Session Valid</span>
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <div className="space-y-6">
        <h2 className="font-serif-heading text-2xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
          Admin Control Center
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link
            to="/admin/events"
            className="group bg-white dark:bg-[#131E30] p-8 rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 hover:-translate-y-1"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0B1F3A] text-[#C6A664] flex items-center justify-center font-bold">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="font-serif-heading text-2xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC] group-hover:text-[#C6A664] transition-colors">
                Event Management
              </h3>
              <p className="text-xs text-[#5B6478] dark:text-[#A9B0BE] leading-relaxed">
                Create new events, edit titles/dates/venues, update ticket prices and seat capacity, or delete expired events.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-[#C6A664]">
              <span>Manage Events</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            to="/admin/events"
            className="group bg-white dark:bg-[#131E30] p-8 rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 hover:-translate-y-1"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0B1F3A] text-[#C6A664] flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-serif-heading text-2xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC] group-hover:text-[#C6A664] transition-colors">
                Registrations & Guest Lists
              </h3>
              <p className="text-xs text-[#5B6478] dark:text-[#A9B0BE] leading-relaxed">
                Inspect registered attendees per event, view guest names, emails, phone numbers, and ticket counts.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-[#C6A664]">
              <span>View Attendee Lists</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
