import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';
import cors from 'cors';
import {app, server} from './utils/socket.js'

dotenv.config();

const PORT = process.env.PORT;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: process.env.CLIENT_URL|| "http://localhost:5173",
  credentials: true, // Allow cookies to be sent
}));


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/messages', messageRoutes);



// server and DB connection

server.listen(PORT, () => {
  console.log("server is running on PORT:" + PORT);
  connectDB();
});

