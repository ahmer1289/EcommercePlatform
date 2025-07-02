const express = require('express');
const { isAuthenticated } = require('../middleware/auth');
const router = express.Router();
const {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    getCategoryWithProducts
} = require('../controllers/categoryController');

// Get all categories
router.get('/', isAuthenticated, getAllCategories);

// Get category with its products
router.get('/:id/products', isAuthenticated, getCategoryWithProducts);

// Create a new category (admin only)
router.post('/', isAuthenticated, createCategory);

// Update a category (admin only)
router.put('/:id', isAuthenticated, updateCategory);

// Delete a category and its products (admin only)
router.delete('/:id', isAuthenticated, deleteCategory);

module.exports = router;
