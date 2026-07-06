import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPropertyById, createBooking } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const PropertyDetail = () => {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [form, setForm] = useState({ fullName: "", phone: "", message: "", preferredMoveInDate: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getPropertyById(id).then(({ data }) => setProperty(data)).catch(console.error);
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (user.role !== "renter") {
      setError("Only renter accounts can submit booking requests.");
      return;
    }

    try {
      await createBooking({ propertyId: id, ...form });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit request");
    }
  };

  if (!property) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-7">
          <h2>{property.title}</h2>
          <p className="text-muted">
            {property.location?.address}, {property.location?.city}
          </p>
          <h4 className="text-primary">₹{property.price} / month</h4>
          <p>{property.description}</p>
          <ul className="list-inline">
            <li className="list-inline-item badge bg-info">{property.propertyType}</li>
            <li className="list-inline-item badge bg-info">{property.bedrooms} BHK</li>
            <li className="list-inline-item badge bg-info">{property.size} sq.ft</li>
          </ul>
          <p><strong>Amenities:</strong> {property.amenities?.join(", ") || "None listed"}</p>
          <hr />
          <h5>Owner Information</h5>
          <p>{property.owner?.name} · {property.owner?.email} · {property.owner?.phone}</p>
        </div>

        <div className="col-md-5">
          <div className="card p-4 shadow-sm">
            <h5>Interested? Send your details</h5>
            {submitted ? (
              <div className="alert alert-success mt-3">
                Your request has been sent! Check "My Bookings" for status updates.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {error && <div className="alert alert-danger">{error}</div>}
                <div className="mb-2">
                  <label className="form-label">Full Name</label>
                  <input className="form-control" name="fullName" required
                    value={form.fullName} onChange={handleChange} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Phone</label>
                  <input className="form-control" name="phone" required
                    value={form.phone} onChange={handleChange} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Preferred Move-in Date</label>
                  <input type="date" className="form-control" name="preferredMoveInDate"
                    value={form.preferredMoveInDate} onChange={handleChange} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Message</label>
                  <textarea className="form-control" name="message" rows={3}
                    value={form.message} onChange={handleChange} />
                </div>
                <button type="submit" className="btn btn-primary w-100 mt-2">
                  Send Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
