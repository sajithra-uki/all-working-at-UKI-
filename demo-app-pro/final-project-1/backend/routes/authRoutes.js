import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../utils/fileHandler.js';

const router = express.Router();

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, phone, address, businessName, businessLicense } = req.body;

    // Validate input
    if (!name || !email || !password || !role) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email, password, and role are required' 
      });
    }

    // Validate role
    if (!['customer', 'seller'].includes(role)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Role must be either customer or seller' 
      });
    }

    const users = readData('users.json');

    // Check if user exists
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email already registered' 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = {
      id: `user-${uuidv4()}`,
      name,
      email,
      password: hashedPassword,
      role,
      phone: phone || '',
      address: address || '',
      createdAt: new Date().toISOString(),
      isActive: true
    };

    // Add seller-specific fields
    if (role === 'seller') {
      newUser.businessName = businessName || '';
      newUser.businessLicense = businessLicense || '';
      newUser.rating = 0;
      newUser.totalSales = 0;
      newUser.approved = false; // Sellers need admin approval
    }

    users.push(newUser);
    writeData('users.json', users);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({ 
      success: true, 
      message: role === 'seller' 
        ? 'Seller registered successfully. Awaiting admin approval.' 
        : 'Customer registered successfully',
      user: userWithoutPassword 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email and password are required' 
      });
    }

    const users = readData('users.json');
    const user = users.find(u => u.email === email);

    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }

    // For demo purposes, check if password is plain text match (for initial demo users)
    let isValidPassword = false;
    
    if (user.password.startsWith('$2a$') || user.password.startsWith('$2b$')) {
      // Hashed password
      isValidPassword = await bcrypt.compare(password, user.password);
    } else {
      // Plain text password (demo accounts)
      isValidPassword = password === user.password;
      
      // Hash it for future use
      if (isValidPassword) {
        user.password = await bcrypt.hash(password, 10);
        writeData('users.json', users);
      }
    }

    if (!isValidPassword) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(403).json({ 
        success: false, 
        message: 'Account is deactivated. Please contact support.' 
      });
    }

    // Check seller approval
    if (user.role === 'seller' && !user.approved) {
      return res.status(403).json({ 
        success: false, 
        message: 'Your seller account is pending admin approval.' 
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        role: user.role,
        name: user.name
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.json({ 
      success: true, 
      message: 'Login successful',
      token,
      user: userWithoutPassword
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get current user profile
router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ success: false, message: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const users = readData('users.json');
    const user = users.find(u => u.id === decoded.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { password: _, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
  } catch (error) {
    res.status(403).json({ success: false, message: 'Invalid token' });
  }
});

export default router;
