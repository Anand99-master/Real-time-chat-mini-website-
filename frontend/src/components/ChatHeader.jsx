import { X } from "lucide-react";
import { useAuthStore } from "../store/pages/useAuthStore";
import { useChatStore } from "../store/pages/useChatStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  if (!selectedUser) return null;

  return (
    <div className="p-3 border-b border-base-300 bg-base-100 shadow flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full overflow-hidden">
          <img
            src={selectedUser.profilePicture || "/avatar.png"}
            alt={selectedUser.fullname}
            className="w-full h-full object-cover"
          />
        </div>

        {/* User info */}
        <div>
          <h3 className="font-medium text-base-content">{selectedUser.fullname}</h3>
          <p className="text-sm text-base-content/70">
            {onlineUsers?.includes(selectedUser._id) ? "Online" : "Offline"}
          </p>
        </div>
      </div>

      {/* Close button */}
      <button
        onClick={() => setSelectedUser(null)}
        className="p-2 rounded-full bg-error hover:bg-error/80 transition shadow-lg text-error-content"
      >
        <X size={18} />
      </button>
    </div>
  );
};

export default ChatHeader;
