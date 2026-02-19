const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path'); // Add this
const connectDB = require('./config/db'); // Use absolute path

dotenv.config();
connectDB();


const app = express();
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const growthRoutes = require('./routes/growth');
const mealsRoutes = require('./routes/meals');
const foodsRoutes = require('./routes/foods');

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/growth', growthRoutes);
app.use('/api/meals', mealsRoutes);
app.use('/api/foods', foodsRoutes);

app.get('/', (req, res) => res.send('Backend is running!'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));