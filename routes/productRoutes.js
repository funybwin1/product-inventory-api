
// Routes: connects each URL to its controller function.
const express = require('express');
const controller = require('../controllers'); // controllers/index.js
const { validateProduct, validatePatch, parseId } = require('../middleware/validate');

const router = express.Router();

router.get('/', controller.getProducts); // list all (with optional filters)
router.get('/low-stock', controller.getLowStock); // must come BEFORE '/:id'
router.get('/:id', parseId, controller.getProduct); // read one
router.post('/', validateProduct, controller.createProduct); // create
router.put('/:id', parseId, validateProduct, controller.replaceProduct); // replace
router.patch('/:id', parseId, validatePatch, controller.updateProduct); // partial edit
router.delete('/:id', parseId, controller.deleteProduct); // remove

module.exports = router; 
