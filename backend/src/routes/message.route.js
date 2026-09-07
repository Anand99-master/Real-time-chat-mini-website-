import express from 'express';
import { protectRoute } from '../middleware/auth.middleware.js';
import { getMessage,getUserForSidebar,sendMessage } from '../controllers/message.controller.js';

const router = express.Router();

router.get("/user", protectRoute, getUserForSidebar);
router.get("/:id",protectRoute,getMessage); // Assuming getMessageById is defined in your controller

router.post("/send/:id",protectRoute,sendMessage); // Assuming sendMessage is defined in your controller

export default router;