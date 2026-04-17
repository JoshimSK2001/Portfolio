import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api"
});

export const projectService = {
  getAll: () => api.get("/projects"),
  create: (payload, token) => api.post("/projects", payload, { headers: { Authorization: `Bearer ${token}` } })
};

export const skillService = {
  getAll: () => api.get("/skills")
};

export const contactService = {
  send: (payload) => api.post("/contact", payload)
};

export const authService = {
  login: (payload) => api.post("/auth/login", payload)
};
