import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../contexts/AuthContext";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, role, loading } = useAuthContext();

  if (loading) return <div style={{padding:20}}>Loading…</div>;
  if (!user) return <Navigate to="/admin-auth" replace />;
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <div style={{padding:20,color:"#b91c1c"}}>Access denied (admin only)</div>;
  }
  return children;
}
