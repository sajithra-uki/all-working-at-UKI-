import express from 'express';
import { readData, writeData } from '../utils/fileHandler.js';
import { authenticateToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all users (Admin only)
router.get('/', authenticateToken, isAdmin, (req, res) => {
  try {
    const users = readData('users.json');
    
    // Remove passwords
    const usersWithoutPasswords = users.map(({ password, ...user }) => user);
    
    res.json({ 
      success: true, 
      count: users.length,
      users: usersWithoutPasswords 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get user by ID (Admin only)
router.get('/:id', authenticateToken, isAdmin, (req, res) => {
  try {
    const users = readData('users.json');
    const user = users.find(u => u.id === req.params.id);

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    const { password, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update user status (Admin only)
router.patch('/:id/status', authenticateToken, isAdmin, (req, res) => {
  try {
    const { isActive } = req.body;
    const users = readData('users.json');
    const userIndex = users.findIndex(u => u.id === req.params.id);

    if (userIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    users[userIndex].isActive = isActive;
    writeData('users.json', users);

    const { password, ...userWithoutPassword } = users[userIndex];
    
    res.json({ 
      success: true, 
      message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
      user: userWithoutPassword 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete user (Admin only)
router.delete('/:id', authenticateToken, isAdmin, (req, res) => {
  try {
    const users = readData('users.json');
    const userIndex = users.findIndex(u => u.id === req.params.id);

    if (userIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // Prevent deleting yourself
    if (users[userIndex].id === req.user.id) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot delete your own account' 
      });
    }

    users.splice(userIndex, 1);
    writeData('users.json', users);

    res.json({ 
      success: true, 
      message: 'User deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get user statistics (Admin only)
router.get('/stats/overview', authenticateToken, isAdmin, (req, res) => {
  try {
    const users = readData('users.json');
    const orders = readData('orders.json');
    const products = readData('products.json');

    const stats = {
      totalUsers: users.length,
      totalCustomers: users.filter(u => u.role === 'customer').length,
      totalSellers: users.filter(u => u.role === 'seller').length,
      totalAdmins: users.filter(u => u.role === 'admin').length,
      pendingSellers: users.filter(u => u.role === 'seller' && !u.approved).length,
      activeUsers: users.filter(u => u.isActive).length,
      totalOrders: orders.length,
      totalProducts: products.length,
      totalRevenue: orders.reduce((sum, order) => sum + order.totalAmount, 0)
    };

    res.json({ success: true, stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
