import React from "react";
import { useAuthStore } from "../store/pages/useAuthStore";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, MessageSquare, Settings, User } from "lucide-react";
import { toast } from "react-hot-toast"; 

export const Navbar = () => {
  const { logout, authUser } = useAuthStore();
  const navigate = useNavigate();

  const handleSettingsClick = () => {
    if (!authUser) {
      toast.error("Sign in required");
    } else {
      navigate("/settings");
    }
  };

  return (
    <header className="w-full z-40 backdrop-blur-md bg-base-100/80 border-b border-base-300 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left - Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 hover:opacity-80 transition-all"
        >
          <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-bold text-base-content">what-Disko</h2>
        </Link>

        {/* Right - Navigation */}
        <nav className="flex items-center gap-3">
          {/* Settings */}
          <button
            onClick={handleSettingsClick}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-base-content hover:bg-base-200 transition"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline"></span>
          </button>

          {authUser ? (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-base-content hover:bg-base-200 transition"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline"></span>
              </Link>

              <button
                onClick={logout}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-error hover:bg-error/10 transition"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline"></span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg text-base-content hover:bg-base-200 transition"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
