const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const dbURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/Ecommerce';

async function connectDB() {

    mongoose.connect(dbURI, {})
        .then(() => console.log('Database connected successfully'))
        .catch(err => console.error('Database connection error:', err));
}

module.exports = connectDB;
