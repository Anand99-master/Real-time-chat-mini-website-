import { useRef, useState } from "react";
import { useChatStore } from "../store/pages/useChatStore";
import { Image, Send, X, Smile } from "lucide-react";
import toast from "react-hot-toast";
import EmojiPicker from "emoji-picker-react";

export const MessageInput = () => {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const fileInputRef = useRef(null);
  const { sendMessage } = useChatStore();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleEmojiClick = (emojiObject) => {
    setText((prev) => prev + emojiObject.emoji);
    setShowEmojiPicker(false); // auto-close after choosing (like WhatsApp)
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;

    try {
      await sendMessage({
        text: text.trim(),
        image: imagePreview,
      });

      // ✅ reset input after sending
      setText("");
      removeImage();
    } catch (error) {
      console.error("Failed to send message:", error);
      toast.error("Message could not be sent");
    }
  };

  return (
    <div className="p-3 w-full border-t border-base-300 bg-base-200 relative">
      {/* Image Preview */}
      {imagePreview && (
        <div className="mb-3 flex items-center gap-2">
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-24 h-24 object-cover rounded-xl border shadow-md"
            />
            <button
              onClick={removeImage}
              type="button"
              className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center 
                         bg-error text-error-content rounded-full shadow-md hover:bg-error/80 transition"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Input + Buttons */}
      <form
        onSubmit={handleSendMessage}
        className="flex items-center gap-2 bg-base-100 rounded-full px-3 py-2 shadow-md relative"
      >
        {/* Image upload button */}
        <button
          type="button"
          className="p-2 text-base-content/70 hover:text-primary transition"
          onClick={() => fileInputRef.current?.click()}
        >
          <Image size={22} />
        </button>

        {/* Emoji picker toggle button */}
        <button
          type="button"
          className="p-2 text-base-content/70 hover:text-primary transition"
          onClick={() => setShowEmojiPicker((prev) => !prev)}
        >
          <Smile size={22} />
        </button>

        {/* Text input */}
        <input
          type="text"
          className="flex-1 bg-transparent outline-none px-2 text-sm text-base-content placeholder-base-content/50"
          placeholder="Type a message"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* Hidden file input */}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleImageChange}
        />

        {/* Send button */}
        <button
          type="submit"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-primary-content hover:bg-primary/80 transition disabled:opacity-50"
          disabled={!text.trim() && !imagePreview}
        >
          <Send size={20} />
        </button>
      </form>

      {/* Emoji Picker Popup */}
      {showEmojiPicker && (
        <div className="absolute bottom-16 left-14 z-50">
          <EmojiPicker onEmojiClick={handleEmojiClick} />
        </div>
      )}
    </div>
  );
};

export default MessageInput;
