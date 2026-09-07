import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../../lib/axios.js";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,

  setSelectedUser: (user) => set({ selectedUser: user }),

  getUsers: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/user");
      set({ users: res.data });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to load users");
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessages: async (userId) => {
    if (!userId) return;
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ messages: res.data });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to load messages");
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser } = get();
    if (!selectedUser?._id) return;

    try {
      // 🚀 Only send to server
      await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
      // ❌ removed set([...messages, res.data]) to avoid duplicates
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to send message");
    }
  },

  subscribeToMessages: () => {
    const socket = useAuthStore.getState().socket;
    const currentSelected = get().selectedUser;
    if (!socket || !currentSelected) return () => {};

    const handler = (newMessage) => {
      const id = currentSelected._id;
      if (newMessage.senderId !== id && newMessage.receiverId !== id) return;

      set((state) => ({ messages: [...state.messages, newMessage] }));
    };

    socket.on("newMessage", handler);
    return () => useAuthStore.getState().socket?.off("newMessage", handler);
  },

  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    socket?.removeAllListeners?.("newMessage");
  },
}));
