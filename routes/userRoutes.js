const { getAllUsers, deleteUser, updatePassword } = require('../controllers/userController');
const { isAuthenticated } = require('../middleware/auth');
const express = require('express');
const userRouter = express.Router();
const upload = require('../middleware/upload');


// API routes
userRouter.get('/allUsers', isAuthenticated, getAllUsers);
userRouter.delete('/deleteUser/:id', isAuthenticated, deleteUser);
userRouter.put('/updatePassword/:id', isAuthenticated, updatePassword);
userRouter.post('/uploadProfilePicture',isAuthenticated,upload.single('profilePicture'),require('../controllers/userController').uploadProfilePicture);

module.exports = { userRouter };

