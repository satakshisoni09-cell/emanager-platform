import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { signOut, useSession } from '../lib/auth-client';
import {
  LayoutDashboard,
  Calendar,
  Users,
  LogOut,
  Home,
  Menu,
  X
} from 'lucide-react';
import Logo from './Logo';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { data: session } = useSession();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/admin/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F3A] flex flex-col md:flex-row transition-colors duration-200">
      {/* Mobile Header Bar */}
      <div className="md:hidden bg-[#0B1F3A] text-white p-4 flex items-center justify-between border-b border-[#C6A664]/20 sticky top-0 z-40">
        <Link to="/">
          <Logo size="sm" lightText={true} />
        </Link>

        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-2 rounded-lg text-white hover:text-[#C6A664]"
        >
          {mobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation (Desktop + Mobile Drawer) */}
      <aside
        className={`${
          mobileSidebarOpen ? 'block' : 'hidden'
        } md:block w-full md:w-64 bg-[#0B1F3A] text-white flex-shrink-0 border-r border-[#C6A664]/20 flex flex-col justify-between p-6 z-30`}
      >
        <div className="space-y-8">
          {/* Header Brand (Desktop) */}
          <div className="hidden md:flex items-center justify-between">
            <Link to="/">
              <Logo size="md" lightText={true} />
            </Link>
          </div>

          {/* User Badge */}
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C6A664] text-[#0B1F3A] flex items-center justify-center font-bold text-sm font-serif-heading">
              {session?.user?.name ? session.user.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-white truncate">{session?.user?.name || 'Admin User'}</p>
              <p className="text-[10px] text-[#A9B0BE] truncate">{session?.user?.email || 'admin@eventmanager.com'}</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-2">
            <Link
              to="/admin/dashboard"
              onClick={() => setMobileSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/admin/dashboard')
                  ? 'bg-[#C6A664] text-[#0B1F3A] shadow-md'
                  : 'text-[#A9B0BE] hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard Overview</span>
            </Link>

            <Link
              to="/admin/events"
              onClick={() => setMobileSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/admin/events')
                  ? 'bg-[#C6A664] text-[#0B1F3A] shadow-md'
                  : 'text-[#A9B0BE] hover:bg-white/10 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Events Management</span>
            </Link>

            <Link
              to="/admin/registrations"
              onClick={() => setMobileSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/admin/registrations')
                  ? 'bg-[#C6A664] text-[#0B1F3A] shadow-md'
                  : 'text-[#A9B0BE] hover:bg-white/10 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Registrations View</span>
            </Link>
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-white/10 space-y-3">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-[#A9B0BE] hover:text-white transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Public Site Home</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-red-400 hover:bg-red-500/20 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto min-h-screen">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
