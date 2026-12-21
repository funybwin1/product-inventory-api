// GET /products
// Lists products. Optional filters: ?category=Food  ?search=milk  ?inStock=true
const store = require('../data/store');

const getProducts = (req, res) => {
  const { category, search, inStock } = req.query;
  let result = store.findAll();

  if (category) {
    result = result.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
  }
  if (search) {
    result = result.filter((p) => p.name.toLowerCase().includes(String(search).toLowerCase()));
  }
  if (inStock === 'true') {
    result = result.filter((p) => p.quantity > 0);
  }

  res.status(200).json({ count: result.length, products: result });
};

module.exports = getProducts;
