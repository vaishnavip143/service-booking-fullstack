// src/features/providerAPI.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/provider",
});

// ✅ Automatically attach JWT
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ===================== PROFILE ===================== */
export const getProfile = () => API.get("/profile");
export const updateProfile = (data) => API.put("/profile", data);
export const getProfileCompletion = () => API.get("/profile/completion");

/* ===================== SERVICES ===================== */
export const getServices = () => API.get("/services");
export const addService = (data) => API.post("/services", data);
export const deleteService = (id) => API.delete(`/services/${id}`);

/* ===================== WORKING HOURS ===================== */
export const getWorkingHours = () => API.get("/working-hours");
export const addWorkingHour = (data) => API.post("/working-hours", data);

/* ===================== BOOKINGS ===================== */
export const getBookings = () => API.get("/bookings");

export default API;
