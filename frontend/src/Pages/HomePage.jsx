import { useChatStore } from "../store/pages/useChatStore.js";
import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";

const HomePage = () => {
  const { selectedUser } = useChatStore();

  return (
    <div className="min-h-screen w-screen bg-base-200 flex items-center justify-center">
      <div className="w-full max-w-7xl h-[95vh] p-4 sm:p-6 md:p-8">
        {/* Main Wrapper */}
        <div
          className="bg-base-100 rounded-2xl shadow-2xl 
            border border-base-300 h-full flex overflow-hidden transition-all"
        >
          {/* Sidebar */}
          <Sidebar />

          {/* Chat Area (take remaining width) */}
          <div className="flex-1 flex bg-base-100">
            {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
