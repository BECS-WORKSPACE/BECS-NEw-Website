const User = require('../models/User');
const Session = require('../models/Session');
const { generateAccessToken, generateRefreshToken, hashPassword, comparePassword, isPasswordStrong } = require('../utils/security');
const EmailProvider = require('../services/providers/EmailProvider');
const crypto = require('crypto');

const MAX_LOGIN_ATTEMPTS = 5;
const LOCK_TIME = 15 * 60 * 1000; // 15 minutes

const getDeviceString = (req) => {
  return req.headers['user-agent'] || 'Unknown Device';
};

const getIpAddress = (req) => {
  return req.headers['x-forwarded-for'] || req.socket?.remoteAddress || req.connection?.remoteAddress || 'Unknown IP';
};

exports.register = async (req, res) => {
  const { name, email, phone, password, confirmPassword } = req.body;

  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      return res.status(400).json({ message: 'An account already exists with this email address.' });
    }

    if (!isPasswordStrong(password)) {
      return res.status(400).json({ 
        message: 'Password must be at least 8 characters long and contain uppercase, lowercase, numbers, and a special character.' 
      });
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: phone ? phone.trim() : '',
      password: hashedPassword,
      legacyRole: 'student', // Default user role
    });

    if (user) {
      const accessToken = generateAccessToken(user._id);
      const refreshToken = generateRefreshToken(user._id);

      // Create Session
      await Session.create({
        user: user._id,
        refreshToken,
        deviceInfo: getDeviceString(req),
        ipAddress: getIpAddress(req),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      });

      res.cookie('jwt', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
      });

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        isAdmin: user.isAdmin,
        isPremium: user.isPremium,
        role: user.legacyRole,
        legacyRole: user.legacyRole,
        age: user.age,
        education: user.education,
        enrolledCourses: user.enrolledCourses,
        profileCompleted: user.profileCompleted,
        enrollmentStatus: user.enrollmentStatus,
        subscriptionValidUntil: user.subscriptionValidUntil,
        token: accessToken,
        refreshToken: refreshToken,
      });
    }
  } catch (error) {
    console.error('Register error', error);
    res.status(500).json({ message: 'Server error during registration. Please try again.' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check if account is locked
    if (user.isLocked) {
      return res.status(403).json({ message: 'Account is temporarily locked due to too many failed attempts. Try again later.' });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      user.loginAttempts = (user.loginAttempts || 0) + 1;
      if (user.loginAttempts >= MAX_LOGIN_ATTEMPTS) {
        user.lockUntil = Date.now() + LOCK_TIME;
      }
      await user.save();
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Successful login - Reset attempts
    user.loginAttempts = 0;
    user.lockUntil = undefined;
    user.lastLogin = Date.now();
    
    // Auto-expire premium subscription on login
    if (user.isPremium && user.subscriptionValidUntil && new Date(user.subscriptionValidUntil).getTime() < Date.now()) {
      user.isPremium = false;
    }
    
    await user.save();

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    // Create a new session
    await Session.create({
      user: user._id,
      refreshToken,
      deviceInfo: getDeviceString(req),
      ipAddress: getIpAddress(req),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    res.cookie('jwt', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      isAdmin: user.isAdmin,
      isPremium: user.isPremium,
      role: user.legacyRole,
      legacyRole: user.legacyRole,
      age: user.age,
      education: user.education,
      enrolledCourses: user.enrolledCourses,
      profileCompleted: user.profileCompleted,
      enrollmentStatus: user.enrollmentStatus,
      subscriptionValidUntil: user.subscriptionValidUntil,
      token: accessToken,
      refreshToken: refreshToken,
    });
  } catch (error) {
    console.error('Login error', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};

exports.refresh = async (req, res) => {
  const refreshToken = req.body?.refreshToken || req.cookies?.jwt;
  if (!refreshToken) {
    return res.status(401).json({ message: 'Unauthorized: No refresh token provided' });
  }

  try {
    const session = await Session.findOne({ refreshToken, isValid: true }).populate('user');
    if (!session || !session.user) {
      return res.status(403).json({ message: 'Forbidden: Invalid session' });
    }

    const jwt = require('jsonwebtoken');
    jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'fallback_refresh_secret', (err, decoded) => {
      if (err || session.user._id.toString() !== decoded.id) {
        return res.status(403).json({ message: 'Forbidden: Token expired or invalid' });
      }

      const accessToken = generateAccessToken(session.user._id);
      res.json({ token: accessToken });
    });
  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(500).json({ message: 'Server error refreshing token' });
  }
};

exports.logout = async (req, res) => {
  const refreshToken = req.body?.refreshToken || req.cookies?.jwt;

  try {
    if (refreshToken) {
      await Session.findOneAndDelete({ refreshToken });
    }
    
    res.clearCookie('jwt', { 
      httpOnly: true, 
      secure: process.env.NODE_ENV === 'production', 
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax' 
    });
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error during logout' });
  }
};

exports.logoutAll = async (req, res) => {
  const refreshToken = req.body?.refreshToken || req.cookies?.jwt;
  
  try {
    if (refreshToken) {
      const session = await Session.findOne({ refreshToken });
      if (session) {
        await Session.deleteMany({ user: session.user });
      }
    }
    res.clearCookie('jwt', { 
      httpOnly: true, 
      secure: process.env.NODE_ENV === 'production', 
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax' 
    });
    res.json({ message: 'Logged out from all devices' });
  } catch (error) {
    res.status(500).json({ message: 'Server error during logout' });
  }
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    if (!email) {
      return res.status(400).json({ message: 'Email address is required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(404).json({ message: 'No account found with this email address' });
    }

    // Generate a 6-digit OTP code for instant user-friendly verification
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store hashed OTP
    user.resetPasswordToken = crypto.createHash('sha256').update(otp).digest('hex');
    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 minutes

    await user.save();

    console.log(`\n======================================================`);
    console.log(`[PASSWORD RESET OTP] For ${normalizedEmail}: ${otp}`);
    console.log(`======================================================\n`);

    // Try sending email via EmailProvider
    try {
      await EmailProvider.send({
        to: normalizedEmail,
        subject: 'BECS - Your Password Reset Verification Code',
        text: `Your BECS password reset code is: ${otp}\n\nThis code will expire in 15 minutes. If you did not request this, please ignore this email.`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
            <h2 style="color: #0f172a; margin-bottom: 16px;">Password Reset Request</h2>
            <p style="color: #475569; font-size: 15px; line-height: 1.5;">You requested to reset your password for your BECS account. Use the 6-digit verification code below to proceed:</p>
            <div style="margin: 24px 0; padding: 16px; background: #f1f5f9; border-radius: 8px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #2563eb;">
              ${otp}
            </div>
            <p style="color: #64748b; font-size: 13px;">This code expires in 15 minutes. If you did not request a password reset, you can safely ignore this email.</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
            <p style="color: #94a3b8; font-size: 12px;">Banerjee Electronics Consultancy Services (BECS) Official</p>
          </div>
        `
      });
    } catch (mailErr) {
      console.warn('Could not send reset email via SMTP, logged OTP to console:', mailErr.message);
    }

    res.status(200).json({ 
      success: true, 
      message: 'Verification code sent to your email address.',
      otpSent: true,
      email: normalizedEmail,
      devOtp: process.env.NODE_ENV !== 'production' ? otp : undefined
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ message: 'Server error processing password reset request' });
  }
};

exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  try {
    if (!email || !otp) {
      return res.status(400).json({ message: 'Email and 6-digit OTP code are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const cleanOtp = String(otp).trim();
    const hashedOtp = crypto.createHash('sha256').update(cleanOtp).digest('hex');

    const user = await User.findOne({
      email: normalizedEmail,
      resetPasswordToken: hashedOtp,
      resetPasswordExpire: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired verification code' });
    }

    res.status(200).json({ 
      success: true, 
      valid: true,
      message: 'Verification code confirmed. You may now enter your new password.' 
    });
  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ message: 'Server error verifying code' });
  }
};

exports.resetPassword = async (req, res) => {
  const tokenFromParams = req.params?.token;
  const { email, otp, token, password, confirmPassword } = req.body;

  try {
    if (!password) {
      return res.status(400).json({ message: 'New password is required' });
    }

    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    if (!isPasswordStrong(password)) {
      return res.status(400).json({ 
        message: 'Password must be at least 8 characters long and contain uppercase, lowercase, numbers, and a special character.' 
      });
    }

    let user;

    // Mode A: verification by email + OTP code
    if (email && otp) {
      const normalizedEmail = email.toLowerCase().trim();
      const cleanOtp = String(otp).trim();
      const hashedOtp = crypto.createHash('sha256').update(cleanOtp).digest('hex');
      user = await User.findOne({
        email: normalizedEmail,
        resetPasswordToken: hashedOtp,
        resetPasswordExpire: { $gt: Date.now() }
      });
    } 
    // Mode B: verification by token in URL params or body
    else if (tokenFromParams || token) {
      const activeToken = tokenFromParams || token;
      const hashedToken = crypto.createHash('sha256').update(activeToken).digest('hex');
      user = await User.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpire: { $gt: Date.now() }
      });
    }

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired reset token or verification code.' });
    }

    user.password = await hashPassword(password);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    user.loginAttempts = 0;
    user.lockUntil = undefined;
    await user.save();

    res.status(200).json({ 
      success: true, 
      message: 'Password reset successfully. You can now log in with your new password.' 
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Server error resetting password' });
  }
};

const { OAuth2Client } = require('google-auth-library');
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID || 'dummy-client-id');

exports.googleAuth = async (req, res) => {
  const { credential } = req.body;
  try {
    if (!credential) {
      return res.status(400).json({ message: 'Google credential is required' });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID || 'dummy-client-id',
    });
    const payload = ticket.getPayload();
    const { email, name, picture } = payload;

    const normalizedEmail = email.toLowerCase().trim();
    let user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      // Register them
      const randomPassword = crypto.randomBytes(16).toString('hex') + 'A1!';
      const hashedPassword = await hashPassword(randomPassword);
      user = await User.create({
        name: name || 'Google User',
        email: normalizedEmail,
        phone: '',
        profilePicture: picture || '',
        password: hashedPassword,
        legacyRole: 'student',
      });
    }

    // Login process
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    await Session.create({
      user: user._id,
      refreshToken,
      deviceInfo: getDeviceString(req),
      ipAddress: getIpAddress(req),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    res.cookie('jwt', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      profilePicture: user.profilePicture || picture || '',
      isAdmin: user.isAdmin,
      isPremium: user.isPremium,
      role: user.legacyRole,
      legacyRole: user.legacyRole,
      token: accessToken,
      refreshToken: refreshToken,
    });
  } catch (error) {
    console.error('Google Auth error', error);
    res.status(401).json({ message: 'Google authentication failed' });
  }
};
