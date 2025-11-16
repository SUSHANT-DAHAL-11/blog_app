import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import * as dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import userRoutes from './routes/users';
import postRoutes from './routes/posts';

dotenv.config();

// Enable mongoose debug mode
mongoose.set('debug', true);

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    if (!mongoURI) {
      throw new Error('MongoDB URI is not defined in environment variables');
    }
    console.log('Attempting to connect to MongoDB...');
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      retryWrites: true,
      w: 'majority',
      dbName: 'freedom' // Add explicit database name
    });
    console.log('Successfully connected to MongoDB');
    
    // Test the connection by trying to get the list of collections
    if (mongoose.connection.db) {
      const collections = await mongoose.connection.db.listCollections().toArray();
      console.log('Available collections:', collections.map(c => c.name));
      
      // Initialize superadmin account if it doesn't exist
      const User = mongoose.model('User');
      const superAdminEmail = 'sushant@gmail.com';
      const existingSuperAdmin = await User.findOne({ email: superAdminEmail });
      
      if (!existingSuperAdmin) {
        console.log('Creating superadmin account...');
        const hashedPassword = await bcrypt.hash('sushant', 12);
        await User.create({
          email: superAdminEmail,
          password: hashedPassword,
          name: 'Super Admin',
          isAdmin: true,
          createdAt: new Date()
        });
        console.log('Superadmin account created successfully');
      } else {
        console.log('Superadmin account already exists');
      }
    } else {
      console.log('Warning: Database connection is not fully established');
    }
  } catch (error: any) {
    console.error('MongoDB connection error:', {
      name: error.name,
      message: error.message,
      stack: error.stack,
      code: error.code
    });
    process.exit(1);
  }
};

connectDB();

// Routes
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// Error handling middleware
import { errorHandler } from './middleware/errorHandler';
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
