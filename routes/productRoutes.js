const express = require('express');
const router = express.Router();

const store = require('../data/data/store');
const {
     validateProduct,
     validatePatch,
     parseId
 } = require('../validate');

// GET  all products
router.get('/', (req, res) => {
    const products = store.findAll();
    res.status(200).json(products);
});

// GET product by ID
router.get('/:id',parseId, (req, res) => {
    const id = req.productId;

    if (!id) {
        return res.status(400).json({
            message: 'Invalid product ID'
         });
    }

    const product = store.findById(id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.status(200).json(product);
});

// ADD a product
router.post('/',  (req, res) => {
    const validation = validateProduct(req.body);

    if (!validation.error) {
        return res.status(400).json({
            message: 'Validation error',
            details: validation.details

        });
    }

    const newProduct = store.add(req.body);
    res.status(20).json(newProduct);

});

    //UPDATE a product
router.put('/:id',parseId, (req, res) => {
    const id = req.productId;

    if (!id) {
        return res.status(400).json({
            message: 'Invalid product ID'
        });
    }

    const validation = validateProduct(req.body);

    if (!validation.error) {
        return res.status(400).json({
            message: 'Validation error',
            details: validation.details
        });
    }

    const updatedProduct = store.update(id, req.body);

    if (!updatedProduct) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }
    res.status(200).json(updatedProduct);
});
// PATCH a product
router.patch('/:id',parseId, (req, res) => {
    const id = req.productId;

    if (!id) {
        return res.status(400).json({
            message: 'Invalid product ID'
        });
    }

    const validation = validatePatch(req.body);

    if (!validation.error) {
        return res.status(400).json({
            message: 'Validation error',
            details: validation.details
        });
    }

    const updatedProduct = store.update(id, req.body);

    if (!updatedProduct) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.status(200).json(updatedProduct);
});

// DELETE a product
router.delete('/:id',parseId,(req, res)=>{
    const id =req.productId;

    if(!id){
        return res.status(400).json({
            message:'Invalid product ID'
        });
    }

    const deletePrduct = store.remove(id);

    if(!deleteProduct){
        return res.status(404).json({
            message:'Product not found'
        });
    }

    return res.status(200).json({
        message:'Product deleted successfully',
        product:deletedProduct
    });
});


module.exports = router;