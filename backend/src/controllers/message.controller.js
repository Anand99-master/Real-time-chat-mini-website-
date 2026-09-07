import mongoose from "mongoose";
import User from "../models/user.model.js";
import Message from "../models/message.model.js";
import cloudinary from "../config/cloudinary.js";
import { getReceiverSocketId, io } from "../utils/socket.js";

export const getUserForSidebar = async (req, res) => {
  try {
    const loggedUserID = req.user._id;

    // Fetch all users except the logged-in one
    const users = await User.find({ _id: { $ne: loggedUserID } })
      .select("-password -__v")
      .lean();

    // Ensure uniqueness by _id (in case of accidental duplicates in DB)
    const uniqueUsers = Array.from(
      new Map(users.map((u) => [u._id.toString(), u])).values()
    );

    res.status(200).json(uniqueUsers);
  } catch (error) {
    console.error("Error fetching users for sidebar:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getMessage = async (req, res) => {
  try {
    const { id: userToChatId } = req.params;
    const myId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(userToChatId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    let imageUrl = null;
    if (image) {
      const uploadedImage = await cloudinary.uploader.upload(image);
      imageUrl = uploadedImage.secure_url;
    }

    const newMessage = await Message.create({
      text,
      senderId,
      image: imageUrl,
      receiverId,
    });

    // send to receiver(s)
    const receiverSocketIds = getReceiverSocketId(receiverId);
    receiverSocketIds.forEach((socketId) => {
      io.to(socketId).emit("newMessage", newMessage);
    });

    // send to sender(s)
    const senderSocketIds = getReceiverSocketId(senderId);
    senderSocketIds.forEach((socketId) => {
      io.to(socketId).emit("newMessage", newMessage);
    });

    res.status(200).json(newMessage);
  } catch (error) {
    console.error("Error sending message:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
