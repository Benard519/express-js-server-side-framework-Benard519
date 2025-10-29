// server.js
const express = require('express');
const productRoutes = require('./routes/products');
const logger = require('./middleware/logger');
const auth = require('./middleware/auth');
const validateProduct = require('./middleware/validateProduct');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json()); // built-in middleware to parse JSON
app.use(logger); // custom logger middleware

// Routes
app.get('/', (req, res) => {
  res.send('Hello World from Express API!');
});

app.use('/api/products', productRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
