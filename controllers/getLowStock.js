// GET /products/low-stock?threshold=5
// Products whose quantity is at or below the threshold (default 5).
const store = require('../data/store');

const getLowStock = (req, res) => {
  const threshold = Number(req.query.threshold ?? 5);
  if (!Number.isFinite(threshold) || threshold < 0) {
    return res.status(400).json({ error: 'threshold must be a number (0 or more)' });
  }
  const low = store.findAll().filter((p) => p.quantity <= threshold);
  res.status(200).json({ threshold, count: low.length, products: low });
};

module.exports = getLowStock;
