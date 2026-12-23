// GET /products
// Lists products. Optional filters: ?category=Food  ?search=milk  ?inStock=true

const store = require('../data/store');

const getProducts = (req, res) => {
  try {
    const { category, search, inStock } = req.query;
    let result = store.findAll();

    // Filter products by category
    if (category) {
      result = result.filter(
        (p) => p.category.toLowerCase() === String(category).trim().toLowerCase()
      );
    }

    // Search products by name
    if (search) {
      result = result.filter(
        (p) => p.name.toLowerCase().includes(String(search).trim().toLowerCase())
      );
    }

    // Show only products that are in stock
    if (inStock === 'true') {
      result = result.filter((p) => p.quantity > 0);
    }

    // Return the filtered products
    res.status(200).json({
      count: result.length,
      products: result
    });

  } catch (error) {
    res.status(500).json({
      message: 'An error occurred while retrieving products.'
    });
  }
};

module.exports = getProducts;