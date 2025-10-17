// src/api/axiosInstance.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // backend base (no /api here)
  withCredentials: true,            // send session cookie
});

// Redirect to OAuth starter when receiving 401 from API
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // full page navigation so browser can follow OAuth redirect
      window.location.href = "http://localhost:8080/oauth2/authorization/google";
    }
    return Promise.reject(error);
  }
);

// API wrappers (use these from React components)
export const authAPI = {
  // user-triggered login
  login: () => {
    window.location.href = "http://localhost:8080/oauth2/authorization/google";
  },

  // logout (backend must handle /logout)
  logout: () => api.post("/logout")
};

// Check login state (recommended endpoint)
export const authStatusAPI = {
  getStatus: () => api.get("/auth/status") // returns { loggedIn: true/false, username: ... }
};

// Profile endpoints (adjust paths if your backend differs)
export const profileAPI = {
  completeStoreProfile: (profileData) => api.post("/api/store-profile/complete", profileData),
  getMyProfile: () => api.get("/api/store-profile/me")
};

// Product endpoints
export const productAPI = {
  // For addProduct you should build a FormData in the component and pass it here.
  // Example usage in component:
  // const fd = new FormData();
  // fd.append("product", new Blob([JSON.stringify(productObject)], { type: "application/json" }));
  // fd.append("images", fileInput.files[0]);
  // productAPI.addProduct(fd);
  addProduct: (formData) => api.post("/api/products/add", formData),
  // get products for current store/user
  getMyProducts: () => api.get("/api/products/me"),
  deleteProduct: (id) => api.delete(`/api/products/${id}`)
};

export default api;
