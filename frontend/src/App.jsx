import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./Pages/HomePage.jsx";
import SignUpPage from "./Pages/SignUpPage.jsx";
import LoginPage from "./Pages/LoginPage.jsx";
import ProfilePage from "./Pages/ProfilePage.jsx";
import SettingsPage from "./Pages/SettingsPage.jsx";
import Navbar from "./components/Navbar.jsx";
import { useAuthStore } from "./store/pages/useAuthStore.js";
import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";

const App = () => {
  const { authUser, checkAuth, isCheckingAuth, connectSocket, disconnectSocket } = useAuthStore();

  useEffect(() => { checkAuth(); }, []); // mount-only

  useEffect(() => {
    if (authUser?._id) connectSocket();
    else disconnectSocket();
  }, [authUser?._id, connectSocket, disconnectSocket]);

  if (isCheckingAuth && !authUser) {
    return (
      <div className="h-screen grid place-items-center">
        <Loader className="size-10 animate-spin" aria-label="Loading" />
      </div>
    );
  }

  return (
    <>
      {authUser && <Navbar />}
      <main>
        <Routes>
          <Route path="/login" element={authUser ? <HomePage /> : <Navigate to="/" />} />
          <Route path="/" element={!authUser ? <LoginPage /> : <Navigate to="/login" />} />
          <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
          <Route path="/profile" element={authUser ? <ProfilePage /> : <Navigate to="/login" />} />
          <Route path="/settings" element={authUser ? <SettingsPage /> : <Navigate to="/login" />} />
        </Routes>
      </main>
      <Toaster position="top-right" />
    </>
  );
};

export default App;
