// Fixed by Peninah Mahalon - GET/products/:id parseId fix
// PUT /products/:id
// Replaces all editable fields of a product (name, category, price, quantity).
const store = require('../data/store');

const replaceProduct = (req, res) => {
  const product = store.update(req.productId, req.validated);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.status(200).json(product);
};

module.exports = replaceProduct;
