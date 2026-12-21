// DELETE /products/:id
// Removes a product and returns it, or 404 if it does not exist.
const store = require('../data/store');

const deleteProduct = (req, res) => {
  const removed = store.remove(req.productId);
  if (!removed) return res.status(404).json({ error: 'Product not found' });
  res.status(200).json({ message: 'Product deleted', product: removed });
};

module.exports = deleteProduct;
