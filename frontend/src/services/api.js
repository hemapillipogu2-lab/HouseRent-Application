import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---- Auth ----
export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);
export const getProfile = () => api.get("/auth/profile");
export const requestOwnerRole = () => api.post("/auth/request-owner");

// ---- Properties ----
export const getProperties = (params) => api.get("/properties", { params });
export const getPropertyById = (id) => api.get(`/properties/${id}`);
export const getMyProperties = () => api.get("/properties/mine");
export const createProperty = (data) => api.post("/properties", data);
export const updateProperty = (id, data) => api.put(`/properties/${id}`, data);
export const deleteProperty = (id) => api.delete(`/properties/${id}`);
export const updatePropertyAvailability = (id, availability) =>
  api.patch(`/properties/${id}/availability`, { availability });

// ---- Bookings ----
export const createBooking = (data) => api.post("/bookings", data);
export const getMyBookings = () => api.get("/bookings/mine");
export const getReceivedBookings = () => api.get("/bookings/received");
export const updateBookingStatus = (id, status) =>
  api.patch(`/bookings/${id}/status`, { status });

// ---- Admin ----
export const getOwnerRequests = () => api.get("/admin/owner-requests");
export const decideOwnerRequest = (id, decision) =>
  api.patch(`/admin/owner-requests/${id}`, { decision });
export const getAllUsers = () => api.get("/admin/users");
export const toggleUserStatus = (id) => api.patch(`/admin/users/${id}/status`);
export const getPlatformStats = () => api.get("/admin/stats");

export default api;
