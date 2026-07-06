import React, { useEffect, useState } from "react";
import {
  getOwnerRequests,
  decideOwnerRequest,
  getAllUsers,
  toggleUserStatus,
  getPlatformStats,
} from "../../services/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [ownerRequests, setOwnerRequests] = useState([]);
  const [users, setUsers] = useState([]);

  const loadAll = () => {
    getPlatformStats().then(({ data }) => setStats(data)).catch(console.error);
    getOwnerRequests().then(({ data }) => setOwnerRequests(data)).catch(console.error);
    getAllUsers().then(({ data }) => setUsers(data)).catch(console.error);
  };

  useEffect(() => { loadAll(); }, []);

  const handleOwnerDecision = async (id, decision) => {
    await decideOwnerRequest(id, decision);
    loadAll();
  };

  const handleToggleStatus = async (id) => {
    await toggleUserStatus(id);
    loadAll();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      {/* Platform stats */}
      {stats && (
        <div className="row mb-4">
          {[
            ["Total Users", stats.totalUsers],
            ["Approved Owners", stats.totalOwners],
            ["Renters", stats.totalRenters],
            ["Properties", stats.totalProperties],
            ["Bookings", stats.totalBookings],
            ["Pending Owner Requests", stats.pendingOwners],
          ].map(([label, value]) => (
            <div className="col-md-2 mb-2" key={label}>
              <div className="card text-center p-3 shadow-sm">
                <h4>{value}</h4>
                <small className="text-muted">{label}</small>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Owner approval queue */}
      <h4 className="mt-4">Pending Owner Requests</h4>
      {ownerRequests.length === 0 ? (
        <p>No pending requests.</p>
      ) : (
        <table className="table table-hover mb-5">
          <thead><tr><th>Name</th><th>Email</th><th>Actions</th></tr></thead>
          <tbody>
            {ownerRequests.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <button className="btn btn-sm btn-success me-2"
                    onClick={() => handleOwnerDecision(u._id, "approved")}>Approve</button>
                  <button className="btn btn-sm btn-danger"
                    onClick={() => handleOwnerDecision(u._id, "rejected")}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* User management */}
      <h4>All Users</h4>
      <table className="table table-hover">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.isActive ? "Active" : "Disabled"}</td>
              <td>
                <button className="btn btn-sm btn-outline-secondary"
                  onClick={() => handleToggleStatus(u._id)}>
                  {u.isActive ? "Disable" : "Enable"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
