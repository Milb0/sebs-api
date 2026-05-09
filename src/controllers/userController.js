const User = require('../models/User');

// GET /api/users/profile
const getProfile = async (req, res) => {
    try {
        res.json(req.user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// PUT /api/users/profile
const updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;

        const updated = await User.findByIdAndUpdate(
            req.user._id,
            { name, email },
            { new: true }
        ).select('-password');

        res.json({ message: 'Profile updated', user: updated });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getProfile, updateProfile };