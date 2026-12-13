import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.js";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="session-check">Verifying your MediCare session...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
