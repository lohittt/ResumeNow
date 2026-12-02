import express from 'express';
import { registerUser, loginUser, getUserById } from '../controllers/userController.js';
import protect from '../middlewares/authMiddleware.js';

const userRoutes = express.Router();

userRoutes.post('/register', registerUser);
userRoutes.post('/login', loginUser);
userRoutes.get('/data',protect, getUserById);

export default userRoutes;