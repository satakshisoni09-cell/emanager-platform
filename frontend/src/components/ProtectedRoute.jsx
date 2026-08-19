import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSession } from '../lib/auth-client';
import { ShieldAlert, Loader2 } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
  const { data: session, isPending, error } = useSession();
  const location = useLocation();

  if (isPending) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-10 h-10 text-[#C6A664] animate-spin" />
        <p className="text-sm font-medium text-[#5B6478] dark:text-[#A9B0BE]">
          Verifying admin security session...
        </p>
      </div>
    );
  }

  if (error || !session || !session.user) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
