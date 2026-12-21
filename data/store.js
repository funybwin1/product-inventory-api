// In-memory data store (no database).
// Data resets every time the server restarts.

const now = () => new Date().toISOString();

let products = [
  { id: 1, name: 'Indomie Noodles (carton)', category: 'Food', price: 6500, quantity: 40 },
  { id: 2, name: 'Peak Milk Tin 400g', category: 'Food', price: 3200, quantity: 3 },
  { id: 3, name: 'Dettol Soap', category: 'Toiletries', price: 900, quantity: 25 },
  { id: 4, name: 'A4 Paper (ream)', category: 'Stationery', price: 5500, quantity: 0 },
].map((p) => ({ ...p, createdAt: now(), updatedAt: now() }));

let nextId = products.length + 1; // keeps IDs unique even after deletes

// Return every product
const findAll = () => products;

// Return one product, or undefined if it does not exist
const findById = (id) => products.find((p) => p.id === id);

// Add a new product and return it
const add = (data) => {
  const product = { id: nextId++, ...data, createdAt: now(), updatedAt: now() };
  products.push(product);
  return product;
};

// Update a product with the given fields. Returns null if not found.
const update = (id, changes) => {
  const product = findById(id);
  if (!product) return null;
  Object.assign(product, changes, { updatedAt: now() });
  return product;
};

// Remove a product. Returns the removed product, or null if not found.
const remove = (id) => {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  const [removed] = products.splice(index, 1);
  return removed;
};

module.exports = { findAll, findById, add, update, remove };
