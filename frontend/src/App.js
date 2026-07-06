import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import { AuthProvider } from "./context/AuthContext";
import AppNavbar from "./components/common/Navbar";
import ProtectedRoute from "./components/common/ProtectedRoute";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Profile from "./pages/Auth/Profile";

import PropertyListing from "./pages/Renter/PropertyListing";
import PropertyDetail from "./pages/Renter/PropertyDetail";
import MyBookings from "./pages/Renter/MyBookings";

import MyProperties from "./pages/Owner/MyProperties";
import BookingRequests from "./pages/Owner/BookingRequests";

import AdminDashboard from "./pages/Admin/AdminDashboard";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppNavbar />

        <Routes>
          {/* Public - anyone can browse properties (Renter dashboard) */}
          <Route path="/" element={<PropertyListing />} />
          <Route path="/property/:id" element={<PropertyDetail />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Any logged-in user */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Renter only */}
          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute allowedRoles={["renter"]}>
                <MyBookings />
              </ProtectedRoute>
            }
          />

          {/* Owner only */}
          <Route
            path="/owner/properties"
            element={
              <ProtectedRoute allowedRoles={["owner"]}>
                <MyProperties />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/bookings"
            element={
              <ProtectedRoute allowedRoles={["owner"]}>
                <BookingRequests />
              </ProtectedRoute>
            }
          />

          {/* Admin only */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
