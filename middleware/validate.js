// Validation middleware for product routes.
// On success the cleaned data is placed on req.validated (or req.productId).

// Check the fields in a request body.
// requireAll = true  -> name, price and quantity must be present (POST, PUT)
// requireAll = false -> only validate the fields that were sent (PATCH)
const checkFields = (body, requireAll) => {
  const errors = [];
  const clean = {};
  const has = (key) => body[key] !== undefined;
  const needed = requireAll ? 'is required and ' : ''; // wording for error messages

  if (requireAll || has('name')) {
    if (typeof body.name !== 'string' || body.name.trim() === '') {
      errors.push(`name ${needed}must be a non-empty string`);
    } else {
      clean.name = body.name.trim();
    }
  }

  if (has('category')) {
    if (typeof body.category !== 'string' || body.category.trim() === '') {
      errors.push('category must be a non-empty string');
    } else {
      clean.category = body.category.trim();
    }
  }

  if (requireAll || has('price')) {
    if (typeof body.price !== 'number' || !Number.isFinite(body.price) || body.price < 0) {
      errors.push(`price ${needed}must be a number (0 or more)`);
    } else {
      clean.price = body.price;
    }
  }

  if (requireAll || has('quantity')) {
    if (!Number.isInteger(body.quantity) || body.quantity < 0) {
      errors.push(`quantity ${needed}must be a whole number (0 or more)`);
    } else {
      clean.quantity = body.quantity;
    }
  }

  return { errors, clean };
};

// POST and PUT: a complete product is required
const validateProduct = (req, res, next) => {
  const { errors, clean } = checkFields(req.body || {}, true);
  if (errors.length) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }
  if (clean.category === undefined) clean.category = 'General'; // default
  req.validated = clean;
  next();
};

// PATCH: at least one valid field is required
const validatePatch = (req, res, next) => {
  const body = req.body || {};
  const { errors, clean } = checkFields(body, false);
  if (errors.length) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }
  if (Object.keys(clean).length === 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: ['Send at least one of: name, category, price, quantity'],
    });
  }
  req.validated = clean;
  next();
};

// Make sure :id in the URL is a positive whole number
const parseId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'id must be a positive whole number' });
  }
  req.productId = id;
  next();
};

module.exports = { validateProduct, validatePatch, parseId };
