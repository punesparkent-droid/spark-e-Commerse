import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import WholesalerAuth from "./pages/wholesaler/wholesalerAuth.jsx";
import CustomerAuth from "./pages/customer/CustomerAuth.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import WholesalerDashboard from "./pages/wholesaler/wholesalerDashboard.jsx";
import CustomerDashboard from "./pages/customer/CustomerDashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminAnnouncements from "./pages/admin/Announcements.jsx";
import AuthScreen from "./pages/AuthScreen.jsx";
import AdminAuth from "./pages/AdminAuth.jsx";
import WholesalerRegister from "./pages/WholesalerRegister.jsx";
import CustomerRegister from "./pages/CustomerRegister.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import WholesalerLogin from "./pages/WholesalerLogin.jsx";
import CustomerLogin from "./pages/CustomerLogin.jsx";




export default function App(){
  return (
    <Routes>
      {/* Landing already exists */}
      <Route path="/" element={<Landing />} />

       {/* Forget Password */}
      <Route path="/forgot-password/:role?" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Admin auth & admin dashboard */}
      <Route path="/admin-auth" element={<AdminAuth />} />
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={["admin"]}>
          <AdminDashboard />
        </ProtectedRoute>
      } />

      {/* Wholesaler auth + dashboard */}
      <Route path="/wholesaler-auth" element={<AuthScreen role="wholesaler" />} />
      <Route path="/wholesaler-register" element={<WholesalerRegister />} />
      <Route path="/wholesaler-login" element={<WholesalerLogin />} />
      <Route path="/wholesaler-dashboard" element={
        <ProtectedRoute allowedRoles={["wholesaler","admin"]}>
          <WholesalerDashboard />
        </ProtectedRoute>
      } />

      {/* Customer auth + dashboard */}
      <Route path="/customer-auth" element={<AuthScreen role="customer" />} />
      <Route path="/customer-register" element={<CustomerRegister />} />
      <Route path="/customer-login" element={<CustomerLogin />} />
      <Route path="/customer-dashboard" element={
        <ProtectedRoute allowedRoles={["customer","admin"]}>
          <CustomerDashboard />
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
