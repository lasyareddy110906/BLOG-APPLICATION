import { create } from "zustand";
import axios from "axios";

// ✅ backend URL from env
const API = import.meta.env.VITE_API_URL;

export const useAuth = create((set) => ({
  currentUser: null,
  loading: false,
  isAuthenticated: false,
  error: null,

  // 🔐 LOGIN
  login: async (userCred) => {
    try {
      set({
        loading: true,
        currentUser: null,
        isAuthenticated: false,
        error: null,
      });

      let res = await axios.post(
        `/auth/login`,
        userCred,
        { withCredentials: true }
      );

      if (res.status === 200) {
        set({
          currentUser: res.data?.payload,
          loading: false,
          isAuthenticated: true,
          error: null,
        });
      }
    } catch (err) {
      console.log("err is ", err);

      set({
        loading: false,
        isAuthenticated: false,
        currentUser: null,
        error:
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Login failed",
      });
    }
  },

  // 🚪 LOGOUT
  logout: async () => {
    try {
      let res = await axios.get(`/auth/logout`, {
        withCredentials: true,
      });

      if (res.status === 200) {
        set({
          currentUser: null,
          isAuthenticated: false,
          error: null,
          loading: false,
        });
      }
    } catch (err) {
      set({
        loading: false,
        isAuthenticated: false,
        currentUser: null,
        error: err.response?.data?.error || "Logout failed",
      });
    }
  },

  // 🔄 CHECK AUTH (refresh login)
  checkAuth: async () => {
    try {
      set({ loading: true });

      const res = await axios.get(`/auth/check-auth`, {
        withCredentials: true,
      });

      set({
        currentUser: res.data.payload,
        isAuthenticated: true,
        loading: false,
      });
    } catch (err) {
      if (err.response?.status === 401) {
        set({
          currentUser: null,
          isAuthenticated: false,
          loading: false,
        });
        return;
      }

      console.error("Auth check failed:", err);
      set({ loading: false });
    }
  },
}));