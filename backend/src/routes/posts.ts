import express from 'express';
import { createPost, getPosts, getUserPosts, deletePost } from '../controllers/postController';
import { auth } from '../middleware/auth';

const router = express.Router();

// Public routes (no auth required)
router.get('/', getPosts);

// Protected routes (require authentication)
router.post('/', auth, createPost);
router.get('/user', auth, getUserPosts);
router.delete('/:postId', auth, deletePost);

export default router;
