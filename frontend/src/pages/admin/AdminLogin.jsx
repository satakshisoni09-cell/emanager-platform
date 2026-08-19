import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { signIn, useSession } from '../../lib/auth-client';
import { ShieldCheck, Mail, Lock, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';

const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: session, isPending } = useSession();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const from = location.state?.from?.pathname || '/admin/dashboard';

  // Redirect if already logged in
  useEffect(() => {
    if (session && session.user) {
      navigate(from, { replace: true });
    }
  }, [session, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email || !password) {
      setErrorMessage('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      const res = await signIn.email({
        email: email.trim(),
        password
      });

      if (res.error) {
        setErrorMessage(res.error.message || 'Invalid email or password credentials.');
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      console.error('Login error:', err);
      setErrorMessage('Failed to connect to authentication server.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signIn.social({
        provider: 'google',
        callbackURL: `${window.location.origin}/admin/dashboard`
      });
    } catch (err) {
      console.error('Google Auth Error:', err);
      setErrorMessage('Google authentication failed.');
    }
  };

  if (isPending) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#C6A664] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-[#131E30] rounded-3xl border border-[#E4E2DC] dark:border-[#25324A] shadow-xl p-8 sm:p-10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#0B1F3A] dark:bg-[#C6A664] text-[#C6A664] dark:text-[#0B1F3A] flex items-center justify-center mx-auto shadow-md">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="font-serif-heading text-3xl font-bold text-[#0B1F3A] dark:text-[#F4F2EC]">
            Admin Portal
          </h1>
          <p className="text-xs text-[#5B6478] dark:text-[#A9B0BE]">
            Sign in with authorized staff credentials to manage events and RSVPs.
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs flex items-start gap-2.5 border border-red-200 dark:border-red-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1.5">
              Admin Email *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6478] dark:text-[#A9B0BE]" />
              <input
                type="email"
                required
                placeholder="admin@eventmanager.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664] focus:ring-1 focus:ring-[#C6A664]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] mb-1.5">
              Password *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6478] dark:text-[#A9B0BE]" />
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] bg-[#FAF9F6] dark:bg-[#0A1220] text-[#0B1F3A] dark:text-[#F4F2EC] text-sm focus:outline-none focus:border-[#C6A664] focus:ring-1 focus:ring-[#C6A664]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#0B1F3A] dark:bg-[#C6A664] text-white dark:text-[#0B1F3A] font-bold text-sm hover:bg-[#132C4F] dark:hover:bg-[#DFB96C] transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2 pt-3"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-[#E4E2DC] dark:border-[#25324A] w-full" />
          <span className="bg-white dark:bg-[#131E30] px-3 text-[11px] uppercase tracking-wider text-[#5B6478] dark:text-[#A9B0BE] shrink-0">
            or continue with
          </span>
        </div>

        {/* Google OAuth Login Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full py-3 px-4 rounded-xl border border-[#E4E2DC] dark:border-[#25324A] hover:border-[#C6A664] text-[#0B1F3A] dark:text-[#F4F2EC] font-medium text-xs flex items-center justify-center gap-3 transition-colors bg-[#FAF9F6] dark:bg-[#0A1220]"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Sign In with Google</span>
        </button>

        {/* Return link */}
        <div className="text-center pt-2">
          <Link to="/" className="text-xs text-[#5B6478] dark:text-[#A9B0BE] hover:text-[#C6A664] font-medium">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
