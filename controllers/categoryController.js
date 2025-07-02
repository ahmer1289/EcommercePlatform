const Category = require('../models/Category');
const Product = require('../models/Product');
const { isAdmin } = require('../middleware/index');


const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find({});
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching categories', error });
    }
}


const createCategory = async (req, res) => {
    isAdmin(req, res, async () => {
        try {
            const { name, description } = req.body;

            if (!name || !description) {
                return res.status(400).json({ message: 'Name and description are required' });
            }

            const newCategory = new Category({ name, description });
            await newCategory.save();
            res.status(201).json(newCategory);
        } catch (error) {
            res.status(500).json({ message: 'Error creating category', error });
        }
    });
}


const updateCategory = async (req, res) => {
    isAdmin(req, res, async () => {
        try {
            const categoryId = req.params.id;
            const { name, description } = req.body;

            // Validate input
            if (!name || !description) {
                return res.status(400).json({ message: 'Name and description are required' });
            }

            const updatedCategory = await Category.findByIdAndUpdate(
                categoryId,
                { name, description },
                { new: true }
            );

            if (!updatedCategory) {
                return res.status(404).json({ message: 'Category not found' });
            }

            res.status(200).json(updatedCategory);
        } catch (error) {
            res.status(500).json({ message: 'Error updating category', error });
        }
    });
}


const deleteCategory = async (req, res) => {
    isAdmin(req, res, async () => {
        try {
            const categoryId = req.params.id;

            const category = await Category.findById(categoryId);
            if (!category) {
                return res.status(404).json({ message: 'Category not found' });
            }

            await Product.deleteMany({ category: categoryId });

            await Category.findByIdAndDelete(categoryId);

            res.status(200).json({
                message: 'Category and all associated products deleted successfully'
            });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting category', error });
        }
    });
}

const getCategoryWithProducts = async (req, res) => {
    try {
        const categoryId = req.params.id;

        const category = await Category.findById(categoryId);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        const products = await Product.find({ category: categoryId });

        res.status(200).json({
            category,
            products,
            productCount: products.length
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching category with products', error });
    }
}


module.exports = {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    getCategoryWithProducts
};
