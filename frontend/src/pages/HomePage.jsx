import React, { useState, useEffect } from 'react';

export default function HomePage() {
  const [healthStatus, setHealthStatus] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    fetch('/api/health')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => setHealthStatus({ loading: false, data, error: null }))
      .catch((err) => setHealthStatus({ loading: false, data: null, error: err.message }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F3A]">
      {/* Header */}
      <header className="border-b border-[#E4E2DC] bg-white px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="font-serif-heading text-2xl font-bold tracking-tight text-[#0B1F3A]">
              Pratinik <span className="text-[#C6A664]">Events</span>
            </span>
          </div>
          <nav className="flex items-center space-x-6">
            <a href="#about" className="text-sm font-medium text-[#5B6478] hover:text-[#0B1F3A] transition-colors">
              About
            </a>
            <a href="#events" className="text-sm font-medium text-[#5B6478] hover:text-[#0B1F3A] transition-colors">
              Events
            </a>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#C6A664]/20 text-[#0B1F3A]">
              Prompt 1 Skeleton
            </span>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-12 flex flex-col justify-center items-center text-center">
        <div className="inline-block px-4 py-1.5 rounded-full bg-[#0B1F3A] text-[#C6A664] text-xs font-semibold tracking-wide uppercase mb-6 shadow-sm">
          Event Management Platform
        </div>
        <h1 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight max-w-3xl leading-tight mb-6">
          Crafting Unforgettable <br className="hidden sm:inline" />
          <span className="text-[#C6A664]">Corporate & Public</span> Experiences
        </h1>
        <p className="text-lg text-[#5B6478] max-w-2xl mb-10">
          Clean project skeleton initialized with React, Tailwind CSS, Node.js Express backend, Mongoose MongoDB setup, and Better Auth integration.
        </p>

        {/* Backend API Health Status Card */}
        <div className="w-full max-w-md bg-white rounded-xl border border-[#E4E2DC] shadow-md p-6 text-left">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-sm tracking-wide uppercase text-[#5B6478]">
              Backend Health Check Status
            </h3>
            <span
              className={`h-3 w-3 rounded-full ${
                healthStatus.loading
                  ? 'bg-yellow-400 animate-pulse'
                  : healthStatus.data
                  ? 'bg-emerald-500'
                  : 'bg-rose-500'
              }`}
            />
          </div>

          {healthStatus.loading && (
            <p className="text-sm text-[#5B6478]">Checking connection to backend server...</p>
          )}

          {healthStatus.error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg">
              <p className="text-xs text-rose-700 font-mono">
                Failed to reach backend (/api/health): {healthStatus.error}
              </p>
              <p className="text-xs text-[#5B6478] mt-1">
                Make sure the backend Express server is running on port 5000.
              </p>
            </div>
          )}

          {healthStatus.data && (
            <div className="space-y-2 font-mono text-xs bg-[#FAF9F6] p-3 rounded-lg border border-[#E4E2DC]">
              <div className="flex justify-between">
                <span className="text-[#5B6478]">Status:</span>
                <span className="font-bold text-emerald-600">{healthStatus.data.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5B6478]">Message:</span>
                <span className="text-[#0B1F3A]">{healthStatus.data.message}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5B6478]">Environment:</span>
                <span className="text-[#0B1F3A]">{healthStatus.data.environment}</span>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E4E2DC] bg-white py-6 text-center text-sm text-[#5B6478]">
        &copy; {new Date().getFullYear()} Pratinik Infotech — Event Management Website Skeleton
      </footer>
    </div>
  );
}
