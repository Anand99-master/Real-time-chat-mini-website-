import express from 'express';
import { login, logout, signup, updateProfile, checkAuth } from '../controllers/auth.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

// Example route for user authentication
router.post("/signup",signup );

router.post("/login",login );

router.post("/logout",logout );

router.put("/update-profile",protectRoute, updateProfile ); //updateProfile function

router.get("/check-auth", protectRoute, checkAuth); // Check authentication status


export default router;
