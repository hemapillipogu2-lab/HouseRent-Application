import React, { useEffect, useState } from "react";
import { getMyBookings } from "../../services/api";
import moment from "moment";

const statusColor = { pending: "warning", approved: "success", rejected: "danger", cancelled: "secondary" };

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    getMyBookings().then(({ data }) => setBookings(data)).catch(console.error);
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Bookings</h2>
      {bookings.length === 0 ? (
        <p>You haven't requested any properties yet.</p>
      ) : (
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Property</th>
              <th>Owner</th>
              <th>Requested On</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td>{b.property?.title}</td>
                <td>{b.owner?.name}</td>
                <td>{moment(b.createdAt).format("DD MMM YYYY")}</td>
                <td><span className={`badge bg-${statusColor[b.status]}`}>{b.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyBookings;
