import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { AuthRequest } from '../middleware/auth';

export const signup = async (req: Request, res: Response, next: Function) => {
  try {
    console.log('Received signup request:', { ...req.body, password: '***' });
    const { email, password, name } = req.body;

    // Validate required fields
    if (!email || !password || !name) {
      return res.status(400).json({ 
        message: 'Please provide email, password, and name' 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        message: 'Please provide a valid email address' 
      });
    }

    // Check if user already exists
    const normalizedEmail = email.toLowerCase();
    console.log('Checking for existing user with normalized email:', normalizedEmail);
    const existingUser = await User.findOne({ email: normalizedEmail }).exec();
    console.log('Existing user check result:', existingUser ? 'Found user' : 'No user found');
    
    if (existingUser) {
      console.log('User already exists with email:', email);
      return res.status(400).json({ message: 'User already exists' });
    }

    // Validate password length
    if (password.length < 6) {
      return res.status(400).json({ 
        message: 'Password must be at least 6 characters long' 
      });
    }

    console.log('Hashing password...');
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create superuser if email matches
    const superAdminEmail = 'sushant@gmail.com';
    const isAdmin = email.toLowerCase() === superAdminEmail.toLowerCase();
    console.log('Admin check:', { email, isSuperAdmin: isAdmin });

    console.log('Creating user...');
    // Create user
    console.log('Attempting to create user with:', { 
      email, 
      name, 
      isAdmin,
      passwordLength: hashedPassword.length 
    });
    
    const user = await User.create({
      email: normalizedEmail, // Use normalized email
      password: hashedPassword,
      name,
      isAdmin,
      createdAt: new Date()
    });
    
    console.log('User created successfully:', { 
      id: user._id,
      email: user.email,
      name: user.name,
      isAdmin: user.isAdmin
    });

    // Generate token
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '1h' }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        isAdmin: user.isAdmin
      }
    });
  } catch (error: any) {
    console.error('Signup error details:', {
      name: error.name,
      message: error.message,
      stack: error.stack,
      code: error.code
    });
    
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: 'Email is already registered' 
      });
    }
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Invalid input data',
        errors: Object.values(error.errors).map((e: any) => e.message)
      });
    }

    // Pass other errors to the error handler middleware
    next(error);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    console.log('Login attempt for email:', email);
    
    // Find user (case-insensitive search)
    const normalizedEmail = email.toLowerCase();
    console.log('Searching for user with normalized email:', normalizedEmail);
    
    const user = await User.findOne({ email: normalizedEmail }).exec();
    console.log('Login user search result:', user ? 'User found' : 'No user found');
    
    if (user) {
      console.log('Found user details:', {
        id: user._id,
        email: user.email,
        name: user.name
      });
    }
    
    if (!user) {
      console.log('User not found with email:', email);
      return res.status(400).json({ message: 'User not found' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '1h' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        isAdmin: user.isAdmin
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in' });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;

    // Only admin or the user themselves can delete the account
    if (!req.user?.isAdmin && req.user?.id !== userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await User.findByIdAndDelete(userId);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user' });
  }
};
