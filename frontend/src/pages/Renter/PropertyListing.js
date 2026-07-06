import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProperties } from "../../services/api";

const PropertyListing = () => {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    city: "",
    minPrice: "",
    maxPrice: "",
    propertyType: "",
    bedrooms: "",
  });
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== "")
      );
      const { data } = await getProperties(cleanFilters);
      setProperties(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProperties();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Find Your Next Home</h2>

      {/* Advanced Property Search filters */}
      <form className="row g-2 mb-4 p-3 bg-light rounded" onSubmit={handleSearch}>
        <div className="col-md-2">
          <input className="form-control" placeholder="City" name="city"
            value={filters.city} onChange={handleFilterChange} />
        </div>
        <div className="col-md-2">
          <select className="form-select" name="propertyType"
            value={filters.propertyType} onChange={handleFilterChange}>
            <option value="">Any Type</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="villa">Villa</option>
            <option value="studio">Studio</option>
            <option value="pg">PG</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>
        <div className="col-md-2">
          <input type="number" className="form-control" placeholder="Min Price" name="minPrice"
            value={filters.minPrice} onChange={handleFilterChange} />
        </div>
        <div className="col-md-2">
          <input type="number" className="form-control" placeholder="Max Price" name="maxPrice"
            value={filters.maxPrice} onChange={handleFilterChange} />
        </div>
        <div className="col-md-2">
          <input type="number" className="form-control" placeholder="Min Bedrooms" name="bedrooms"
            value={filters.bedrooms} onChange={handleFilterChange} />
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary w-100" type="submit">Search</button>
        </div>
      </form>

      {loading ? (
        <p>Loading properties...</p>
      ) : properties.length === 0 ? (
        <p>No properties match your search.</p>
      ) : (
        <div className="row">
          {properties.map((p) => (
            <div className="col-md-4 mb-4" key={p._id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{p.title}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">
                    {p.location?.city} · ₹{p.price}/mo
                  </h6>
                  <p className="card-text">
                    {p.bedrooms} BHK · {p.propertyType} · {p.size || "N/A"} sq.ft
                  </p>
                  <span className={`badge ${p.availability === "available" ? "bg-success" : "bg-secondary"} mb-2`}>
                    {p.availability}
                  </span>
                  <br />
                  <Link to={`/property/${p._id}`} className="btn btn-outline-primary btn-sm">
                    Get Info
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PropertyListing;
