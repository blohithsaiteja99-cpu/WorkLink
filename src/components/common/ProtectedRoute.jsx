import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { ROLE_HOME } from '../../constants/routes.js';

/**
 * ProtectedRoute — guards routes by authentication and role.
 * @param {string[]} allowedRoles — e.g. ['ADMIN'] or ['MANAGER','WORKER']
 */
export default function ProtectedRoute({ allowedRoles, children }) {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    // Redirect to user's own dashboard
    return <Navigate to={ROLE_HOME[role] || '/login'} replace />;
  }

  return children;
}
