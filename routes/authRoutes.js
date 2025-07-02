const { register, login, } = require('../controllers/authController');
const express = require('express');
const authRouter = express.Router();

const upload = require('../middleware/upload');

//register
authRouter.post('/register', upload.single('profilePicture'), register);

// login
authRouter.post('/login', login);


module.exports = { authRouter };
