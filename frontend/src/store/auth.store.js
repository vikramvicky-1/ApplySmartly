import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

const useAuthStore = create((set) => ({
  user: null,
  isLoggedIn: false,
  isLoading: false,
  isCheckingAuth: true,
  error: null,

  setUser: (user) => set({ user, isLoggedIn: !!user }),
  setError: (error) => set({ error }),

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ user: res.data, isLoggedIn: true });
    } catch (error) {
      set({ user: null, isLoggedIn: false });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async (data, navigate) => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      set({ user: res.data, isLoggedIn: true });
      toast.success("Account created successfully");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.error || "Signup failed");
    } finally {
      set({ isLoading: false });
    }
  },

  login: async (data, navigate) => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ user: res.data, isLoggedIn: true });
      toast.success("Logged in successfully");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.error || "Login failed");
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async (navigate) => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ user: null, isLoggedIn: false });
      toast.success("Logged out successfully");
      if (navigate) navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.error || "Logout failed");
    }
  },

  googleLogin: async (credential, navigate) => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.post("/auth/google", { credential });
      set({ user: res.data, isLoggedIn: true });
      toast.success("Logged in with Google");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.error || "Google login failed");
    } finally {
      set({ isLoading: false });
    }
  },
}));

export default useAuthStore;
