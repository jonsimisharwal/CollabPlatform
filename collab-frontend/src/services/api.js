import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach JWT token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

// ── Auth ─────────────────────────────────────────
export const authAPI = {
  login: (data) => API.post("/auth/login", data),
  register: (data) => API.post("/auth/register", data),
  getUser: () => API.get("/auth/profile"),
};

// ── Tasks ─────────────────────────────────────────
export const taskAPI = {
  getAll: () => API.get("/tasks/"),
  getById: (id) => API.get(`/tasks/get/${id}`),
  create: (data) => API.post("/tasks/create", data),
  update: (id, data) => API.put(`/tasks/update/${id}`, data),
  delete: (id) => API.delete(`/tasks/delete/${id}`),
  
};

// ── Incidents ─────────────────────────────────────
export const incidentAPI = {
  getAll: () => API.get("/incident/incidents"),
  getById: (id) => API.get(`/incident/${id}`),
  create: (data) => API.post("/incident/create", data),
  update: (id, data) => API.put(`/incident/update/${id}`, data),
  delete: (id) => API.delete(`/incident/delete/${id}`),
};

// ── Messages ──────────────────────────────────────
export const chatAPI = {
  getMessages: (channel) => API.get(`/chat/messages?channel=${channel}`),
};

export default API;