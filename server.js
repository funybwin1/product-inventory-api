// Product Inventory API - entry point
const express = require('express');
const logger = require('./middleware/logger');
const productRoutes = require('./routes/productRoutes');

const app = express();

app.use(logger); // log every request
app.use(express.json()); // parse JSON bodies
app.use('/products', productRoutes); // use product routes

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'Product Inventory API',
    endpoints: [
      'GET    /products',
      'GET    /products/low-stock',
      'GET    /products/:id',
      'POST   /products',
      'PUT    /products/:id',
      'PATCH  /products/:id',
      'DELETE /products/:id',
    ],
  });
});

app.use('/products', productRoutes);

// 404 for any unknown route
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler (also catches invalid JSON bodies)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Product Inventory API running on http://localhost:${PORT}`));
