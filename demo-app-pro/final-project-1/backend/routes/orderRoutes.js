import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../utils/fileHandler.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create new order (Customer only)
router.post('/', authenticateToken, (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Order must contain at least one item' 
      });
    }

    const orders = readData('orders.json');
    const products = readData('products.json');
    const users = readData('users.json');

    // Calculate total and validate stock
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = products.find(p => p.id === item.productId);
      
      if (!product) {
        return res.status(404).json({ 
          success: false, 
          message: `Product ${item.productId} not found` 
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          success: false, 
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}` 
        });
      }

      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;

      orderItems.push({
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        price: product.price,
        quantity: item.quantity,
        subtotal: itemTotal,
        sellerId: product.sellerId,
        sellerName: product.sellerName
      });

      // Update product stock
      product.stock -= item.quantity;
    }

    // Update products stock
    writeData('products.json', products);

    // Create order
    const newOrder = {
      id: `order-${uuidv4()}`,
      customerId: req.user.id,
      customerName: req.user.name,
      items: orderItems,
      totalAmount,
      shippingAddress: shippingAddress || '',
      paymentMethod: paymentMethod || 'Cash on Delivery',
      status: 'pending',
      paymentStatus: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    orders.push(newOrder);
    writeData('orders.json', orders);

    // Update seller sales count
    for (const item of orderItems) {
      const sellerIndex = users.findIndex(u => u.id === item.sellerId);
      if (sellerIndex !== -1) {
        users[sellerIndex].totalSales = (users[sellerIndex].totalSales || 0) + 1;
      }
    }
    writeData('users.json', users);

    res.status(201).json({ 
      success: true, 
      message: 'Order placed successfully',
      order: newOrder 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get user orders
router.get('/my-orders', authenticateToken, (req, res) => {
  try {
    const orders = readData('orders.json');
    
    let userOrders = [];

    if (req.user.role === 'customer') {
      // Customers see their own orders
      userOrders = orders.filter(o => o.customerId === req.user.id);
    } else if (req.user.role === 'seller') {
      // Sellers see orders containing their products
      userOrders = orders.filter(o => 
        o.items.some(item => item.sellerId === req.user.id)
      ).map(order => ({
        ...order,
        items: order.items.filter(item => item.sellerId === req.user.id)
      }));
    } else if (req.user.role === 'admin') {
      // Admins see all orders
      userOrders = orders;
    }

    res.json({ 
      success: true, 
      count: userOrders.length,
      orders: userOrders.sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      )
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get single order
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const orders = readData('orders.json');
    const order = orders.find(o => o.id === req.params.id);

    if (!order) {
      return res.status(404).json({ 
        success: false, 
        message: 'Order not found' 
      });
    }

    // Check access permissions
    const canAccess = 
      req.user.role === 'admin' ||
      order.customerId === req.user.id ||
      (req.user.role === 'seller' && order.items.some(item => item.sellerId === req.user.id));

    if (!canAccess) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update order status (Seller/Admin only)
router.patch('/:id/status', authenticateToken, (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        success: false, 
        message: `Status must be one of: ${validStatuses.join(', ')}` 
      });
    }

    const orders = readData('orders.json');
    const orderIndex = orders.findIndex(o => o.id === req.params.id);

    if (orderIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Order not found' 
      });
    }

    const order = orders[orderIndex];

    // Check permissions
    const canUpdate = 
      req.user.role === 'admin' ||
      (req.user.role === 'seller' && order.items.some(item => item.sellerId === req.user.id));

    if (!canUpdate) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    order.status = status;
    order.updatedAt = new Date().toISOString();

    writeData('orders.json', orders);

    res.json({ 
      success: true, 
      message: 'Order status updated',
      order 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all orders (Admin only)
router.get('/', authenticateToken, (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Admin access required' 
      });
    }

    const orders = readData('orders.json');
    
    res.json({ 
      success: true, 
      count: orders.length,
      orders: orders.sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      )
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
