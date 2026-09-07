const MessageSkeleton = () => {
  const skeletonMessages = Array(6).fill(null);
  const widths = ["w-32", "w-40", "w-52", "w-64"]; // varied widths

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {skeletonMessages.map((_, idx) => (
        <div
          key={idx}
          className={`chat ${idx % 2 === 0 ? "chat-start" : "chat-end"}`}
        >
          {/* Avatar */}
          <div className="chat-image avatar">
            <div className="size-10 rounded-full">
              <div className="skeleton w-full h-full rounded-full animate-pulse" />
            </div>
          </div>

          {/* Username */}
          <div className="chat-header mb-1">
            <div className="skeleton h-4 w-16 rounded-md animate-pulse" />
          </div>

          {/* Bubble */}
          <div className="chat-bubble bg-transparent p-0">
            <div
              className={`skeleton h-16 ${widths[idx % widths.length]} rounded-lg animate-pulse`}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessageSkeleton;
