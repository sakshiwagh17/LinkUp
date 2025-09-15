import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useChatStore = create((set) => ({
  messages: [],
  users: [],
  selectedUser: null,
  isUserLoading: false,
  isMessageLoading: false,
  onlineUsers:[],

  getUsers: async () => {
    set({ isUserLoading: true });
    try {
      const res = await axiosInstance.get("/message/users");
      set({ users: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      set({ isUserLoading: false });
    }
  },

  getMessage: async () => {
    set({ isMessageLoading: true });
    try {
      const res = await axiosInstance.get(`/message/${userId}`);
      set({ messages: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      set({ isMessageLoading: false });
    }
  },

  sendMessage:async (messageData) => {
    const {selectedUser,messages}=get();
    try {
      const res=await axiosInstance.post(`/message/send/${id}`);
      
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  },

   setSelectedUser: (selectedUser) => set({ selectedUser }),
}));
