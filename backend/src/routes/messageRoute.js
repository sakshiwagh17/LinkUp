import express from 'express';
import { getMessage, getUserfromSideBar } from '../controllers/message.controller.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const messageRoute=express.Router();

messageRoute.get('/user',protectRoute,getUserfromSideBar);
messageRoute.get('/:id',protectRoute,getMessage)

export default messageRoute;