import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Vehicle APIs
export const vehicleAPI = {
  getAll: () => apiClient.get("/vehicles"),
  getById: (id) => apiClient.get(`/vehicles/${id}`),
  create: (data) => apiClient.post("/vehicles", data),
  update: (id, data) => apiClient.put(`/vehicles/${id}`, data),
  delete: (id) => apiClient.delete(`/vehicles/${id}`),
};

// Trip APIs
export const tripAPI = {
  getAll: () => apiClient.get("/trips"),
  getById: (id) => apiClient.get(`/trips/${id}`),
  create: (data) => apiClient.post("/trips", data),
  update: (id, data) => apiClient.put(`/trips/${id}`, data),
  updateStatus: (id, status) =>
    apiClient.patch(`/trips/${id}/status`, { status }),
};

// Driver APIs
export const driverAPI = {
  getAll: () => apiClient.get("/drivers"),
  getById: (id) => apiClient.get(`/drivers/${id}`),
  create: (data) => apiClient.post("/drivers", data),
  update: (id, data) => apiClient.put(`/drivers/${id}`, data),
};

// Dashboard APIs
export const dashboardAPI = {
  getStats: () => apiClient.get("/dashboard/stats"),
  getRecentTrips: () => apiClient.get("/dashboard/recent-trips"),
  getFleetStatus: () => apiClient.get("/dashboard/fleet-status"),
};

// Auth APIs
export const authAPI = {
  login: (email, password) =>
    apiClient.post("/auth/login", { email, password }),
  logout: () => apiClient.post("/auth/logout"),
  register: (data) => apiClient.post("/auth/register", data),
};

export default apiClient;
