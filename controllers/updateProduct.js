// PATCH /products/:id
// Changes only the fields that were sent, for example { "quantity": 30 }.
const store = require('../data/store');

const updateProduct = (req, res) => {
  const product = store.update(req.productId, req.validated);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.status(200).json(product);
};

module.exports = updateProduct;
