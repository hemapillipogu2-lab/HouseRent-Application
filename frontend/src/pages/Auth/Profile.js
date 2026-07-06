import React, { useState } from "react";
import { requestOwnerRole } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const Profile = () => {
  const { user, login } = useAuth();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleRequestOwner = async () => {
    setError("");
    setMessage("");
    try {
      const { data } = await requestOwnerRole();
      // refresh local user state so the navbar/routes reflect the new pending role
      login({ ...user, role: data.user.role, ownerStatus: data.user.ownerStatus });
      setMessage(data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 500 }}>
      <h2 className="mb-4">My Profile</h2>
      <div className="card p-4 shadow-sm">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        {user.role === "owner" && <p><strong>Owner Status:</strong> {user.ownerStatus}</p>}

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        {user.role === "renter" && (
          <button className="btn btn-primary mt-2" onClick={handleRequestOwner}>
            Become a Property Owner
          </button>
        )}

        {user.role === "owner" && user.ownerStatus === "pending" && (
          <p className="text-muted mt-2">
            Your owner request is awaiting admin approval.
          </p>
        )}
      </div>
    </div>
  );
};

export default Profile;
