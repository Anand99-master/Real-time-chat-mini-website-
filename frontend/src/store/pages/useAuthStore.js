import { create } from "zustand";
import { axiosInstance } from "../../lib/axios.js";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

// Backend URL (change port if needed)
const BASE_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost:5001"
    : "/";

export const useAuthStore = create((set, get) => ({
  authUser: null,
  isCheckingAuth: true,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,
  onlineUsers: [],
  socket: null,

  //  Check if user is already logged in (session / cookie based)
  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check-auth");
      set({ authUser: res.data });

      // reconnect socket if auth is valid
      get().connectSocket();
    } catch {
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  // Sign up
  signUp: async (data, navigate) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      toast.success("Account created successfully");
      set({ authUser: res.data });
      navigate("/login"); // go to login page after signup
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong in signup");
    } finally {
      set({ isSigningUp: false });
    }
  },

  // 🔹 Login
  login: async (data) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ authUser: res.data });
      toast.success("Logged in successfully");

      // connect socket immediately after login
      get().connectSocket();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong in login");
    } finally {
      set({ isLoggingIn: false });
    }
  },

  // Update Profile
  updateProfile: async (data) => {
    set({ isUpdatingProfile: true });
    try {
      const res = await axiosInstance.put("/auth/update-profile", data);
      set({ authUser: res.data });
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong updating profile");
    } finally {
      set({ isUpdatingProfile: false });
    }
  },

  // 🔹 Logout
  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authUser: null });
      toast.success("Logged out successfully");

      // disconnect socket on logout
      get().disconnectSocket();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong in logout");
    }
  },

  // 🔹 Connect Socket
  connectSocket: () => {
    const { authUser, socket } = get();

    if (!authUser || socket?.connected) return; // already connected or not logged in

    const s = io(BASE_URL, {
      query: { userId: authUser._id }, //  send unique MongoDB _id to server
      withCredentials: true,
      autoConnect: true,
    });

    // store socket instance
    set({ socket: s });

    // listen for online users from server
    s.on("getOnlineUsers", (ids) => set({ onlineUsers: ids }));

    // optional: debug logs
    s.on("connect", () => console.log("Socket connected:", s.id, "for user:", authUser._id));
    s.on("disconnect", () => console.log("Socket disconnected:", authUser._id));
  },

  //  Disconnect Socket
  disconnectSocket: () => {
    const s = get().socket;
    if (s?.connected) s.disconnect();
    set({ socket: null, onlineUsers: [] });
  },
}));
