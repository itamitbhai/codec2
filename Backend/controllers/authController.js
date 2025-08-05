const User = require('../models/User'); // 🔍 Model with DB logic

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // ✅ 1. Check if user exists
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // ✅ 2. Compare password (hashed in real app)
    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    // ✅ 3. Respond with success (or generate JWT token)
    res.json({ message: 'Login successful', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { login };
