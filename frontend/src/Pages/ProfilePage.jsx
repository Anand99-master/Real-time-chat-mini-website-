import { useState } from "react";
import { useAuthStore } from "../store/pages/useAuthStore.js";
import { Camera, Mail, User } from "lucide-react";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);

      // ✅ send full payload (backend requires profilePicture, fullName, email)
      await updateProfile({
        profilePicture: base64Image,
        fullname: authUser?.fullname || "",
        email: authUser?.email || ""
      });
    };
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-r from-blue-400 to-purple-500 flex justify-center items-center p-6">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-10 w-full max-w-3xl border border-white/40">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800">My Profile</h1>
          <p className="text-gray-500">Manage your personal information</p>
        </div>

        {/* Avatar */}
        <div className="flex flex-col items-center mb-10">
          <div className="relative">
            <img
              src={selectedImg || authUser?.profilePicture || "/avatar.png"}
              alt="Profile"
              className="w-36 h-36 rounded-full border-4 border-white shadow-lg object-cover"
            />
            <label
              htmlFor="avatar-upload"
              className={`absolute bottom-2 right-2 bg-gradient-to-r from-purple-500 to-indigo-500 hover:scale-105 p-3 rounded-full cursor-pointer transition-all shadow-md ${
                isUpdatingProfile ? "animate-pulse pointer-events-none" : ""
              }`}
            >
              <Camera className="w-5 h-5 text-white" />
              <input
                type="file"
                id="avatar-upload"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={isUpdatingProfile}
              />
            </label>
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mt-4">
            {authUser?.fullname || "Guest User"}
          </h2>
          <p className="text-gray-500 flex items-center gap-2 mt-1">
            <Mail className="w-4 h-4" /> {authUser?.email || "No email"}
          </p>
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-xl p-5 border">
            <p className="text-sm text-gray-500 flex items-center gap-2">
              <User className="w-4 h-4" /> Member Since
            </p>
            <p className="text-lg font-medium text-gray-800">
              {authUser?.createdAt?.split("T")[0] }
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 border">
            <p className="text-sm text-gray-500">Account Status</p>
            <p className="text-lg font-semibold text-green-600">Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
