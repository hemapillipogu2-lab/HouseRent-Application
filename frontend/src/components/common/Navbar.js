import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AppNavbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">HouseRent</Link>
      <div className="collapse navbar-collapse justify-content-end">
        <ul className="navbar-nav align-items-center gap-3">
          <li className="nav-item"><Link className="nav-link" to="/">Browse Properties</Link></li>

          {isAuthenticated && user.role === "renter" && (
            <li className="nav-item"><Link className="nav-link" to="/my-bookings">My Bookings</Link></li>
          )}

          {isAuthenticated && user.role === "owner" && (
            <>
              <li className="nav-item"><Link className="nav-link" to="/owner/properties">My Properties</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/owner/bookings">Booking Requests</Link></li>
            </>
          )}

          {isAuthenticated && user.role === "admin" && (
            <li className="nav-item"><Link className="nav-link" to="/admin">Admin Panel</Link></li>
          )}

          {isAuthenticated && (
            <li className="nav-item"><Link className="nav-link" to="/profile">Profile</Link></li>
          )}

          {isAuthenticated ? (
            <li className="nav-item">
              <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                Logout ({user.name})
              </button>
            </li>
          ) : (
            <>
              <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default AppNavbar;
