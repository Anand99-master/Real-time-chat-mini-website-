import { create } from "zustand";

export const useThemeStore = create((set) => {
  // Fallback to "light" if nothing in localStorage
  const savedTheme = localStorage.getItem("chat-theme") || "light";

  // Apply it immediately
  document.documentElement.setAttribute("data-theme", savedTheme);

  return {
    theme: savedTheme,
    setTheme: (theme) => {
      console.log("Changing theme to:", theme); // debug
      localStorage.setItem("chat-theme", theme);
      document.documentElement.setAttribute("data-theme", theme);
      set({ theme });
    },
  };
});
