import express from 'express';
import { signup, login, deleteUser } from '../controllers/userController';
import { auth } from '../middleware/auth';

const router = express.Router();

// Public routes
router.post('/signup', signup);
router.post('/login', login);

// Protected routes
router.delete('/:userId', auth, deleteUser);

export default router;
