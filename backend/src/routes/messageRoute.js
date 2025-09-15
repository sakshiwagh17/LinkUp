import express from 'express';
import { getMessage, getUserfromSideBar, sendMessage } from '../controllers/message.controller.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const messageRoute=express.Router();

messageRoute.get('/users',protectRoute,getUserfromSideBar);
messageRoute.get('/:id',protectRoute,getMessage)
messageRoute.post("/send/:id",protectRoute,sendMessage);

export default messageRoute;