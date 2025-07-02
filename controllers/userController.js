const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { isAdmin } = require('../middleware/index');


const getAllUsers = (req, res) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({
            message: 'Access denied. Admins only.'
        });
    }

    User.find({})
        .then(users => {
            res.status(200).json(users);
        })
        .catch(err => {
            res.status(500).json({ message: 'Error fetching users', error: err });
        });
}


const deleteUser = (req, res) => {
    // Check if the user is an admin
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({
            message: 'Access denied. Admins only.'
        });
    }

    const userId = req.params.id;
    User.findByIdAndDelete(userId)
        .then(() => {
            res.status(200).json({ message: 'User deleted successfully' });
        })
        .catch(err => {
            res.status(500).json({ message: 'Error deleting user', error: err });
        });
}

const updatePassword = async (req, res) => {
    const userId = req.params.id;
    const { oldPassword, newPassword } = req.body;

    try {
        // Validate input
        if (!oldPassword || !newPassword) {
            return res.status(400).json({ message: 'Old and new passwords are required' });
        }

        // Find user by ID
        const user = await User.findById(userId).select('+password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check old password
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Old password is incorrect' });
        }

        // Update password
        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        return res.status(200).json({ message: 'Password updated successfully' });
    } catch (error) {
        console.error('Error updating password:', error);
        return res.status(500).json({ message: 'Server error during password update' });
    }
}

const uploadProfilePicture = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        const userId = req.user._id;
        const profilePicturePath = req.file.path.replace(/\\/g, '/');
        const user = await User.findByIdAndUpdate(
            userId,
            { profilePicture: profilePicturePath },
            { new: true }
        );
        res.status(200).json({
            message: 'Profile picture updated successfully',
            profilePicture: user.profilePicture
        });
    } catch (error) {
        res.status(500).json({ message: 'Error uploading profile picture', error });
    }
};

module.exports = {
    getAllUsers,
    deleteUser,
    updatePassword,
    uploadProfilePicture
};
