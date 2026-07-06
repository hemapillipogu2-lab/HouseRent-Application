import React, { useEffect, useState } from "react";
import { getReceivedBookings, updateBookingStatus } from "../../services/api";
import moment from "moment";

const BookingRequests = () => {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = () => {
    getReceivedBookings().then(({ data }) => setBookings(data)).catch(console.error);
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleDecision = async (id, status) => {
    await updateBookingStatus(id, status);
    fetchBookings();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Booking Requests</h2>
      {bookings.length === 0 ? (
        <p>No booking requests yet.</p>
      ) : (
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Property</th><th>Renter</th><th>Contact</th><th>Requested</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td>{b.property?.title}</td>
                <td>{b.renter?.name}</td>
                <td>{b.renterDetails?.phone}</td>
                <td>{moment(b.createdAt).format("DD MMM YYYY")}</td>
                <td>{b.status}</td>
                <td>
                  {b.status === "pending" ? (
                    <>
                      <button className="btn btn-sm btn-success me-2"
                        onClick={() => handleDecision(b._id, "approved")}>Approve</button>
                      <button className="btn btn-sm btn-danger"
                        onClick={() => handleDecision(b._id, "rejected")}>Reject</button>
                    </>
                  ) : (
                    <span className="text-muted">No actions</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BookingRequests;
