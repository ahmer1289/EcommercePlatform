const Product = require('../models/Product');
const Category = require('../models/Category');
const { isAdmninOrSeller } = require('../middleware/index');



const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({}).populate('category');
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error });
    }
}

const createProduct = async (req, res) => {
    isAdmninOrSeller(req, res, async () => {
        try {
            const { productName, price, stock, imageUrl, category, available } = req.body;

            // Validate input
            if (!productName || !price || !stock || !imageUrl || !category) {
                return res.status(400).json({ message: 'ProductName, price, stock, imageUrl and category are required' });
            }


            const categoryExists = await Category.findById(category);
            if (!categoryExists) {
                return res.status(400).json({ message: 'Invalid category ID' });
            }

            const newProduct = new Product({
                productName,
                price,
                stock,
                imageUrl,
                category,
                available: available !== undefined ? available : true
            });

            await newProduct.save();

            // Populate category info in response
            await newProduct.populate('category');

            res.status(201).json(newProduct);
        } catch (error) {
            res.status(500).json({ message: 'Error creating product', error });
        }
    });
}

const updateProduct = async (req, res) => {
    isAdmninOrSeller(req, res, async () => {
        try {
            const productId = req.params.id;
            const { productName, price, stock, imageUrl, category, available } = req.body;

            if (category) {
                const categoryExists = await Category.findById(category);
                if (!categoryExists) {
                    return res.status(400).json({ message: 'Invalid category ID' });
                }
            }

            const updateData = {};
            if (productName) updateData.productName = productName;
            if (price !== undefined) updateData.price = price;
            if (stock !== undefined) updateData.stock = stock;
            if (imageUrl) updateData.imageUrl = imageUrl;
            if (category) updateData.category = category;
            if (available !== undefined) updateData.available = available;

            const updatedProduct = await Product.findByIdAndUpdate(
                productId,
                updateData,
                { new: true }
            ).populate('category');

            if (!updatedProduct) {
                return res.status(404).json({ message: 'Product not found' });
            }

            res.status(200).json(updatedProduct);
        } catch (error) {
            res.status(500).json({ message: 'Error updating product', error });
        }
    });
}

const deleteProduct = async (req, res) => {
    isAdmninOrSeller(req, res, async () => {
        try {
            const productId = req.params.id;

            const deletedProduct = await Product.findByIdAndDelete(productId);

            if (!deletedProduct) {
                return res.status(404).json({ message: 'Product not found' });
            }

            res.status(200).json({ message: 'Product deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting product', error });
        }
    });
}


const getProductsByCategory = async (req, res) => {
    try {
        const categoryId = req.params.categoryId;

        const categoryExists = await Category.findById(categoryId);
        if (!categoryExists) {
            return res.status(404).json({ message: 'Category not found' });
        }

        const products = await Product.find({ category: categoryId }).populate('category');
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products by category', error });
    }
}

module.exports = {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getProductsByCategory
};
