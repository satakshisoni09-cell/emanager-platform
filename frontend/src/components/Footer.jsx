import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-[#0B1F3A] text-white border-t border-[#C6A664]/20 pt-16 pb-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/">
              <Logo size="md" lightText={true} />
            </Link>
            <p className="text-sm text-[#A9B0BE] leading-relaxed">
              Premier event management & discovery platform — hosting weddings, birthday parties, corporate summits, workshops, receptions, and concerts.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif-heading text-lg font-semibold text-[#C6A664]">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-[#A9B0BE]">
              <li>
                <Link to="/" className="hover:text-white transition-colors duration-150">
                  Home Page
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-white transition-colors duration-150">
                  Explore All Events
                </Link>
              </li>
              <li>
                <a href="/#about" className="hover:text-white transition-colors duration-150">
                  About Us
                </a>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-[#C6A664] transition-colors duration-150 flex items-center gap-1">
                  <span>Admin Login</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-serif-heading text-lg font-semibold text-[#C6A664]">Event Categories</h4>
            <ul className="space-y-2.5 text-sm text-[#A9B0BE]">
              <li>
                <Link to="/events?category=Wedding" className="hover:text-white transition-colors">
                  Weddings & Receptions
                </Link>
              </li>
              <li>
                <Link to="/events?category=Birthday+Party" className="hover:text-white transition-colors">
                  Birthday Parties
                </Link>
              </li>
              <li>
                <Link to="/events?category=Workshops" className="hover:text-white transition-colors">
                  Workshops & Masterclasses
                </Link>
              </li>
              <li>
                <Link to="/events?category=Technology" className="hover:text-white transition-colors">
                  Technology & AI Summits
                </Link>
              </li>
              <li>
                <Link to="/events?category=Corporate" className="hover:text-white transition-colors">
                  Corporate Conferences
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-serif-heading text-lg font-semibold text-[#C6A664]">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-[#A9B0BE]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C6A664] mt-0.5 shrink-0" />
                <span>Pratinik Infotech Tech Hub, Sector 62, Noida, UP, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C6A664] shrink-0" />
                <span>+91 (120) 456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C6A664] shrink-0" />
                <span>contact@pratinik.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#A9B0BE]">
          <p>© {new Date().getFullYear()} Emanager Event Management Platform. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Powered by</span>
            <span className="text-white font-medium">Pratinik Infotech</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
