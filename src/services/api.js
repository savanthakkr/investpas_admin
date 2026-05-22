import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

const getDataInBrowser = (key) => {
  try {
    const value = localStorage.getItem(key);

    if (!value) return null;

    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

// =====================
// Attach Token Automatically
// =====================
API.interceptors.request.use((config) => {
  try {
    const auth = getDataInBrowser("auth");

    if (auth && auth.token) {
      config.headers.Authorization = `Bearer ${auth.token}`;
    }
  } catch (err) {
    // if parsing fails, do nothing and let requests continue without Authorization
    console.warn("Failed to parse auth from localStorage", err);
  }

  return config;
});

// =====================
// AUTH API
// =====================
export const adminLogin = (data) => {
  return API.post("/admin/login", data);
};

// =====================
// LOGOUT API
// =====================
export const adminLogout = () => {
  return API.post("/admin/logout");
};

// Helper utilities for unified auth storage
export const setAuth = (auth) => {
  try {
    // remove legacy keys to keep single source of truth
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // sanitize user object: ensure no password or sensitive fields are stored
    const safeAuth = { ...auth };
    if (safeAuth.user && typeof safeAuth.user === "object") {
      const userCopy = { ...safeAuth.user };
      // remove any field that looks like a password
      Object.keys(userCopy).forEach((k) => {
        if (k.toLowerCase().includes("password") || k.toLowerCase().includes("pwd")) {
          delete userCopy[k];
        }
      });
      safeAuth.user = userCopy;
    }

    localStorage.setItem("auth", JSON.stringify(safeAuth));
  } catch (err) {
    console.warn("Failed to set auth in localStorage", err);
  }
};

export const getAuth = () => {
  try {
    const auth = getDataInBrowser("auth");
    return auth && typeof auth === "object" ? auth : null;
  } catch (err) {
    console.warn("Failed to parse auth from localStorage", err);
    return null;
  }
};

export const clearAuth = () => {
  try {
    localStorage.removeItem("auth");
    // keep backward compatibility: remove older keys if present
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  } catch (err) {
    console.warn("Failed to clear auth from localStorage", err);
  }
};

// =====================
// USERS APIs
// =====================
export const getUsers = () => {
  return API.get("/admin/users");
};

export const getUserDetails = (id) => {
  return API.get(`/admin/users/${id}`);
};

export const getUserChallenges = (id) => {
  return API.get(`/admin/users/${id}/challenges`);
};

export default API;