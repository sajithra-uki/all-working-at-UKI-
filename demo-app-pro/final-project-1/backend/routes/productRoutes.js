import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../utils/fileHandler.js';
import { authenticateToken, isSeller, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all products (Public)
router.get('/', (req, res) => {
  try {
    const products = readData('products.json');
    const { category, search, minPrice, maxPrice, sellerId } = req.query;

    let filteredProducts = products;

    // Filter by category
    if (category && category !== 'all') {
      filteredProducts = filteredProducts.filter(p => 
        p.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by search query
    if (search) {
      filteredProducts = filteredProducts.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
      );
    }

    // Filter by price range
    if (minPrice) {
      filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
    }

    // Filter by seller
    if (sellerId) {
      filteredProducts = filteredProducts.filter(p => p.sellerId === sellerId);
    }

    res.json({ 
      success: true, 
      count: filteredProducts.length,
      products: filteredProducts 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get single product (Public)
router.get('/:id', (req, res) => {
  try {
    const products = readData('products.json');
    const product = products.find(p => p.id === req.params.id);

    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create new product (Seller/Admin only)
router.post('/', authenticateToken, isSeller, (req, res) => {
  try {
    const products = readData('products.json');
    const users = readData('users.json');
    
    const {
      name, description, price, category, image, stock,
      nutritionalInfo, tags
    } = req.body;

    // Validate required fields
    if (!name || !description || !price || !category) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, description, price, and category are required' 
      });
    }

    // Get seller info
    const seller = users.find(u => u.id === req.user.id);

    const newProduct = {
      id: `prod-${uuidv4()}`,
      name,
      description,
      price: parseFloat(price),
      category,
      image: image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
      stock: stock || 0,
      sellerId: req.user.id,
      sellerName: seller?.businessName || seller?.name || 'Unknown Seller',
      nutritionalInfo: nutritionalInfo || {},
      tags: tags || [],
      isNatural: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    products.push(newProduct);
    writeData('products.json', products);

    res.status(201).json({ 
      success: true, 
      message: 'Product created successfully',
      product: newProduct 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update product (Seller/Admin only)
router.put('/:id', authenticateToken, isSeller, (req, res) => {
  try {
    const products = readData('products.json');
    const productIndex = products.findIndex(p => p.id === req.params.id);

    if (productIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    const product = products[productIndex];

    // Check ownership (sellers can only update their own products)
    if (req.user.role === 'seller' && product.sellerId !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'You can only update your own products' 
      });
    }

    // Update product
    const updatedProduct = {
      ...product,
      ...req.body,
      id: product.id, // Preserve ID
      sellerId: product.sellerId, // Preserve seller ID
      createdAt: product.createdAt, // Preserve creation date
      updatedAt: new Date().toISOString()
    };

    products[productIndex] = updatedProduct;
    writeData('products.json', products);

    res.json({ 
      success: true, 
      message: 'Product updated successfully',
      product: updatedProduct 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete product (Seller/Admin only)
router.delete('/:id', authenticateToken, isSeller, (req, res) => {
  try {
    const products = readData('products.json');
    const productIndex = products.findIndex(p => p.id === req.params.id);

    if (productIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    const product = products[productIndex];

    // Check ownership (sellers can only delete their own products)
    if (req.user.role === 'seller' && product.sellerId !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'You can only delete your own products' 
      });
    }

    products.splice(productIndex, 1);
    writeData('products.json', products);

    res.json({ 
      success: true, 
      message: 'Product deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get product categories (Public)
router.get('/meta/categories', (req, res) => {
  try {
    const products = readData('products.json');
    const categories = [...new Set(products.map(p => p.category))];
    
    res.json({ 
      success: true, 
      categories 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
