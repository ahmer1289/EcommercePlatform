const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { generateToken } = require('../middleware/index');
const path = require('path');


const validateRegistrationInput = (req) => {
    const { fullName, email, password, role, username } = req.body;


    if (!fullName || !email || !password || !username) {
        return { isValid: false, message: 'All fields are required' };
    }


    if (password.length < 6) {
        return { isValid: false, message: 'Password must be at least 6 characters long' };
    }


    if (!/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(email)) {
        return { isValid: false, message: 'Invalid email format' };
    }




    if (role && !['customer', 'admin', 'seller'].includes(role)) {
        return { isValid: false, message: 'Invalid role' };
    }

    return { isValid: true };
};


const register = async (req, res) => {
    try {
        const { fullName, email, password, role, username } = req.body;

        const validation = validateRegistrationInput(req);
        if (!validation.isValid) {
            return res.status(400).json({ message: validation.message });
        }

        const existingUser = await User.findOne({
            $or: [{ email }, { username }]
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'User with this email or username already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        let profilePicture = '';
        if (req.file) {
            profilePicture = req.file.path.replace(/\\/g, '/');
        }

        const newUser = new User({
            fullName,
            email,
            password: hashedPassword,
            role: role || 'customer',
            username,
            profilePicture 
        });

        await newUser.save();

        const token = generateToken(newUser);

        const userResponse = {
            _id: newUser._id,
            fullName: newUser.fullName,
            email: newUser.email,
            username: newUser.username,
            role: newUser.role,
            profilePicture: newUser.profilePicture
        };

        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            maxAge: 24 * 60 * 60 * 1000 
        });

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            user: userResponse
        });

    } catch (error) {
        console.error('Error during registration:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error during registration'
        });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
  
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }


        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }


        const token = generateToken(user);


        const userResponse = {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            username: user.username,
            role: user.role
        };


        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            maxAge: 24 * 60 * 60 * 1000 
        });

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: userResponse
        });

    } catch (error) {
        console.error('Error during login:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error during login'
        });
    }
}



module.exports = {
    register,
    login,
};
