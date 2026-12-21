// Collects every controller so the routes file can use one require.
module.exports = {
  getProducts: require('./getProducts'),
  getLowStock: require('./getLowStock'),
  getProduct: require('./getProduct'),
  createProduct: require('./createProduct'),
  replaceProduct: require('./replaceProduct'),
  updateProduct: require('./updateProduct'),
  deleteProduct: require('./deleteProduct'),
};
