const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Import models
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

// Import middleware
const auth = require('./middleware/auth');
const admin = require('./middleware/admin');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// Stats route for admin dashboard
app.get('/api/admin/stats', auth, admin, async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const productCount = await Product.countDocuments();
    const orderCount = await Order.countDocuments();
    
    // Calculate total sales
    const orders = await Order.find();
    const totalSales = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
    
    // Mock data for charts (you can implement real aggregation)
    const userGrowth = [
      { month: "Jan", users: 450, sales: 12000 },
      { month: "Feb", users: 520, sales: 15000 },
      { month: "Mar", users: 680, sales: 18500 },
      { month: "Apr", users: 750, sales: 22000 },
      { month: "May", users: 890, sales: 26500 },
      { month: "Jun", users: 1020, sales: 31000 }
    ];
    
    // Get real category distribution from products
    const products = await Product.find();
    const categoryMap = {};
    products.forEach(product => {
      categoryMap[product.category] = (categoryMap[product.category] || 0) + 1;
    });
    
    const categoryDistribution = Object.keys(categoryMap).map(category => ({
      name: category.charAt(0).toUpperCase() + category.slice(1),
      value: categoryMap[category]
    }));
    
    // If no products, use mock data
    const finalCategoryDistribution = categoryDistribution.length > 0 
      ? categoryDistribution 
      : [
          { name: "Vegetables", value: 20 },
          { name: "Proteins", value: 25 },
          { name: "Breakfast", value: 20 },
          { name: "Smoothies", value: 15 },
          { name: "Others", value: 20 }
        ];
    
    res.json({
      totalUsers: userCount,
      totalProducts: productCount,
      totalOrders: orderCount,
      totalSales: `$${(totalSales / 1000).toFixed(1)}K`,
      monthlySales: "$31K",
      activePlans: 342,
      userGrowth,
      categoryDistribution: finalCategoryDistribution
    });
  } catch (error) {
    console.error('Stats route error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to SAJIS API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});