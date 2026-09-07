
import { generateToken } from '../lib/utils.js';
import User from '../models/user.model.js';
import bcrypt from 'bcryptjs'; 
import cloudinary from '../config/cloudinary.js';

export const signup = async (req, res) => {
    const { fullname,email, password } = req.body;
    // Here you would typically handle user registration logic, such as saving the user to a database
    try {
        if (!fullname || !email || !password) {
            return res.status(400).json({ 
                message: "All fields are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
            
        }
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            fullname: fullname,
            email: email,
            password: hashedPassword
        });

        await newUser.save();
            //jwt token generation can be added here
    const token = generateToken(newUser.id,res)     
            await newUser.save();

            res.status(201).json({ _id: newUser.id,
                fullname: newUser.fullname,
                email: newUser.email,
                profilePicture: newUser.profilePicture,
                token
            });
        
    } catch (error) {
        console.error("Error during signup:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const login = async (req, res) => {

    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        // If password matches, generate token and send response
        res.status(200).json({
            _id: user.id,
            fullname: user.fullname,
            email: user.email,
            profilePicture: user.profilePicture,
            token: generateToken(user.id, res) // Generate and send token
        });
    } catch (error) {
        console.error("Error during login:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const logout = (req, res) => {
    try {
        res.cookie("jwt", "", { maxAge: 0 });
        res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        console.error("Error during logout:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const updateProfile = async (req, res) => {
  try {
    const { profilePicture } = req.body;
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized, user not found" });
    }

    if (!profilePicture) {
      return res.status(400).json({ message: "Profile picture is required" });
    }

    const uploadResponse = await cloudinary.uploader.upload(profilePicture);

    const updatedUser = await User.findByIdAndUpdate(
   userId,
  { profilePicture: uploadResponse.secure_url }, 
  { new: true }
);


    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error in updateProfile:", error.message);
    res.status(500).json({ message: error.message }); // show real error instead of generic
  }
};

export const checkAuth = (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        res.status(200).json({
            _id: req.user.id,
            fullname: req.user.fullname,
            email: req.user.email,
            profilePicture: req.user.profilePicture,
        });
       } catch (error) {
    console.error("Error in updateProfile:", error);
    res.status(500).json({ message: "Internal server error", error: error.message });
}
}






