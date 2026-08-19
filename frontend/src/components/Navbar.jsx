import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldCheck } from 'lucide-react';
import Logo from './Logo';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass-nav border-b border-[#E4E2DC] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Unified Logo */}
          <Link to="/">
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors duration-150 ${
                isActive('/')
                  ? 'text-[#C6A664] font-semibold'
                  : 'text-[#0B1F3A] hover:text-[#C6A664]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/events"
              className={`text-sm font-medium transition-colors duration-150 ${
                isActive('/events')
                  ? 'text-[#C6A664] font-semibold'
                  : 'text-[#0B1F3A] hover:text-[#C6A664]'
              }`}
            >
              Explore Events
            </Link>
            <a
              href="/#about"
              className="text-sm font-medium text-[#0B1F3A] hover:text-[#C6A664] transition-colors duration-150"
            >
              About Us
            </a>
          </div>

          {/* Right Action: Admin Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/admin/login"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] text-white hover:bg-[#132c4f] border border-transparent hover:border-[#C6A664] transition-all duration-200 shadow-sm text-sm font-medium"
            >
              <ShieldCheck className="w-4 h-4 text-[#C6A664]" />
              <span>Admin Portal</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#0B1F3A] hover:text-[#C6A664]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E4E2DC] bg-[#FAF9F6] px-4 pt-3 pb-6 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#0B1F3A] hover:bg-[#E4E2DC]/50"
          >
            Home
          </Link>
          <Link
            to="/events"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#0B1F3A] hover:bg-[#E4E2DC]/50"
          >
            Explore Events
          </Link>
          <a
            href="/#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#0B1F3A] hover:bg-[#E4E2DC]/50"
          >
            About Us
          </a>
          <Link
            to="/admin/login"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 w-full justify-center px-4 py-2.5 rounded-xl bg-[#0B1F3A] text-white hover:bg-[#132c4f] font-medium"
          >
            <ShieldCheck className="w-4 h-4 text-[#C6A664]" />
            <span>Admin Portal</span>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
