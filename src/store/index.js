import { create } from "zustand";

/* AUTH STORE */
export const useAuthStore = create((set) => ({
  isAuthenticated: false,
  user: null,

  login: (email, password) => {
    console.log("Login:", email);
    set({ 
      isAuthenticated: true, 
      user: { email, name: 'User', avatar: 'JD' }
    });
  },

  logout: () => set({ isAuthenticated: false, user: null }),
}));

/* UI STORE */
export const useUIStore = create((set) => ({
  sidebarOpen: true,
  isDarkMode: false,

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));
