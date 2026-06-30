const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  mobile: user.mobile,
  uid: user.uid,
  gender: user.gender,
  avatar: user.avatar,
  email: user.email,
  role: user.role,
  suspended: user.suspended,
  createdAt: user.createdAt,
});

// @route POST /api/auth/register
// body: { name, mobile, uid, gender, password }
exports.register = async (req, res) => {
  try {
    const { name, mobile, uid, gender, password } = req.body;

    if (!name || !mobile || !password) {
      return res.status(400).json({ message: 'Name, mobile and password are required' });
    }

    const existing = await User.findOne({ mobile });
    if (existing) {
      return res.status(409).json({ message: 'Mobile number is already registered.' });
    }

    const user = await User.create({
      name,
      mobile,
      uid,
      gender,
      password,
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${name}`,
    });

    const token = signToken(user._id);
    res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

// @route POST /api/auth/login
// body: { mobile, password }
exports.login = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    if (!mobile || !password) {
      return res.status(400).json({ message: 'Mobile number and password are required' });
    }

    const user = await User.findOne({ mobile }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid mobile number or password.' });
    }

    if (user.suspended) {
      return res.status(403).json({ message: 'Account suspended. Contact support.' });
    }

    const token = signToken(user._id);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};

// @route GET /api/auth/me
exports.getMe = async (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
};
