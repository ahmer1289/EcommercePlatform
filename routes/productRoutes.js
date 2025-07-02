const express = require('express');
const { isAuthenticated } = require('../middleware/auth');
const router = express.Router();
const {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getProductsByCategory
} = require('../controllers/productController');

// Get all products
router.get('/', getAllProducts);

// Get products by category
router.get('/category/:categoryId', isAuthenticated, getProductsByCategory);

// Create a new product (admin/seller only)
router.post('/', isAuthenticated, createProduct);

// Update a product (admin/seller only)
router.put('/:id', isAuthenticated, updateProduct);

// Delete a product (admin/seller only)
router.delete('/:id', isAuthenticated, deleteProduct);

module.exports = router;
