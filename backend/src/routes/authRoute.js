import express from 'express';
import { checkAuth, logout, signIn, signUp, updateProfile } from '../controllers/auth.controller.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const authRoute=express.Router();

authRoute.post('/signup',signUp);
authRoute.post('/login',signIn);
authRoute.post('/logout',logout);

authRoute.post('/update-profile',protectRoute,updateProfile);
authRoute.get('/check',protectRoute,checkAuth);
export default authRoute;