import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT to every outgoing request, if present.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("smarttrack_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Normalize errors and handle expired/invalid sessions globally.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      localStorage.removeItem("smarttrack_token");
      localStorage.removeItem("smarttrack_user");
      // Avoid redirect loops if the 401 came from the login request itself.
      if (!window.location.pathname.includes("/login")) {
        window.location.assign("/login");
      }
    }

    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Something went wrong. Please try again.";

    return Promise.reject({ ...error, message });
  }
);

export default api;
