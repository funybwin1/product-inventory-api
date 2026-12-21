// POST /products
// Adds a new product. The validateProduct middleware has already checked the
// body and put the clean data in req.validated.
const store = require('../data/store');

const createProduct = (req, res) => {
  const product = store.add(req.validated);
  res.status(201).json(product);
};

module.exports = createProduct;
