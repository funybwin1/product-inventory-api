// GET /products/:id
// Returns one product, or 404 if it does not exist.
// (parseId middleware has already put the number in req.productId)
const store = require('../data/store');

const getProduct = (req, res) => {
  const product = store.findById(req.productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.status(200).json(product);
};

module.exports = getProduct;
