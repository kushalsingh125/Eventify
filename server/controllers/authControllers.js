const User = require('../models/User');
const OTP = require('../models/OTP');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendOtpEmail } = require('../utils/email');

// Generate JWT Token
const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Generate OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};


// Register User
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'user',
      isVerified: false
    });

    const otp = generateOTP();

    await OTP.create({
      email,
      otp,
      action: 'account_verification'
    });

    await sendOtpEmail(email, otp, 'account_verification');

    res.status(201).json({
      message: 'User registered successfully. Please check your email for OTP.',
      email: user.email
    });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


// Login User
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: 'Invalid credentials, Please sign up first'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    if (!user.isVerified && user.role !== 'admin') {
      const otp = generateOTP();

      await OTP.findOneAndDelete({
        email: user.email,
        action: 'account_verification'
      });

      await OTP.create({
        email: user.email,
        otp,
        action: 'account_verification'
      });

      await sendOtpEmail(user.email, otp, 'account_verification');

      return res.status(403).json({
        message: 'Account not verified',
        needsVerification: true,
        email: user.email
      });
    }

    res.json({
      message: 'Login successful',
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user.id, user.role)
    });

  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      error: error.message
    });
  }
};


// Verify OTP
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const validOTP = await OTP.findOne({
      email,
      otp,
      action: 'account_verification'
    });

    if (!validOTP) {
      return res.status(400).json({
        message: 'Invalid or expired OTP'
      });
    }

   const user = await User.findOneAndUpdate(
    { email },
    { isVerified: true },
    { returnDocument: 'after' }
);

    await OTP.deleteOne({ _id: validOTP._id });

    res.json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user.id, user.role)
    });

  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      error: error.message
    });
  }
};