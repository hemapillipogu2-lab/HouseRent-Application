import React, { useEffect, useState } from "react";
import {
  getMyProperties,
  createProperty,
  updateProperty,
  deleteProperty,
  updatePropertyAvailability,
} from "../../services/api";

const emptyForm = {
  title: "", description: "", propertyType: "apartment", price: "",
  city: "", address: "", bedrooms: "", bathrooms: "", size: "", amenities: "",
};

const MyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const fetchProperties = () => {
    getMyProperties().then(({ data }) => setProperties(data)).catch(console.error);
  };

  useEffect(() => { fetchProperties(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = {
      title: form.title,
      description: form.description,
      propertyType: form.propertyType,
      price: Number(form.price),
      bedrooms: Number(form.bedrooms) || 0,
      bathrooms: Number(form.bathrooms) || 0,
      size: Number(form.size) || 0,
      location: { city: form.city, address: form.address },
      amenities: form.amenities ? form.amenities.split(",").map((a) => a.trim()) : [],
    };

    try {
      if (editingId) {
        await updateProperty(editingId, payload);
      } else {
        await createProperty(payload);
      }
      resetForm();
      fetchProperties();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save property");
    }
  };

  const handleEdit = (p) => {
    setForm({
      title: p.title, description: p.description, propertyType: p.propertyType,
      price: p.price, city: p.location?.city, address: p.location?.address,
      bedrooms: p.bedrooms, bathrooms: p.bathrooms, size: p.size,
      amenities: p.amenities?.join(", ") || "",
    });
    setEditingId(p._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this property?")) {
      await deleteProperty(id);
      fetchProperties();
    }
  };

  const handleAvailabilityChange = async (id, availability) => {
    await updatePropertyAvailability(id, availability);
    fetchProperties();
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Properties</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ Add Property"}
        </button>
      </div>

      {showForm && (
        <form className="card p-4 mb-4 shadow-sm" onSubmit={handleSubmit}>
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="row g-2">
            <div className="col-md-6">
              <input className="form-control" placeholder="Title" name="title" required
                value={form.title} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <select className="form-select" name="propertyType"
                value={form.propertyType} onChange={handleChange}>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="villa">Villa</option>
                <option value="studio">Studio</option>
                <option value="pg">PG</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>
            <div className="col-12">
              <textarea className="form-control" placeholder="Description" name="description" required
                value={form.description} onChange={handleChange} />
            </div>
            <div className="col-md-4">
              <input type="number" className="form-control" placeholder="Price / month" name="price" required
                value={form.price} onChange={handleChange} />
            </div>
            <div className="col-md-4">
              <input className="form-control" placeholder="City" name="city" required
                value={form.city} onChange={handleChange} />
            </div>
            <div className="col-md-4">
              <input className="form-control" placeholder="Address" name="address"
                value={form.address} onChange={handleChange} />
            </div>
            <div className="col-md-4">
              <input type="number" className="form-control" placeholder="Bedrooms" name="bedrooms"
                value={form.bedrooms} onChange={handleChange} />
            </div>
            <div className="col-md-4">
              <input type="number" className="form-control" placeholder="Bathrooms" name="bathrooms"
                value={form.bathrooms} onChange={handleChange} />
            </div>
            <div className="col-md-4">
              <input type="number" className="form-control" placeholder="Size (sq.ft)" name="size"
                value={form.size} onChange={handleChange} />
            </div>
            <div className="col-12">
              <input className="form-control" placeholder="Amenities (comma separated)" name="amenities"
                value={form.amenities} onChange={handleChange} />
            </div>
          </div>
          <button type="submit" className="btn btn-success mt-3">
            {editingId ? "Update Property" : "Create Property"}
          </button>
        </form>
      )}

      <table className="table table-hover">
        <thead>
          <tr>
            <th>Title</th><th>City</th><th>Price</th><th>Availability</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {properties.map((p) => (
            <tr key={p._id}>
              <td>{p.title}</td>
              <td>{p.location?.city}</td>
              <td>₹{p.price}</td>
              <td>
                <select className="form-select form-select-sm" value={p.availability}
                  onChange={(e) => handleAvailabilityChange(p._id, e.target.value)}>
                  <option value="available">Available</option>
                  <option value="booked">Booked</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </td>
              <td>
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(p)}>Edit</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyProperties;
