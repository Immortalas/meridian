import { OAuth2Client } from 'google-auth-library';
import crypto from 'node:crypto';
import { User } from '../models/index.js';
import { signToken } from '../middleware/auth.js';
import { Email } from '../utils/email.js';

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const cookieOpts = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

function sendAuth(res, user, status = 200) {
  const token = signToken(user._id);
  user.password = undefined;
  res.cookie('token', token, cookieOpts).status(status).json({ token, user });
}

const genOtp = () => String(Math.floor(100000 + Math.random() * 900000));

/** POST /api/auth/register — creates user (unverified) + sends OTP. */
export async function register(req, res) {
  const { name, email, phone, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ error: 'Email already registered' });

  const code = genOtp();
  const user = await User.create({
    name, email, phone, password,
    otp: { code, expiresAt: new Date(Date.now() + 10 * 60 * 1000) },
  });
  await Email.otp(email, code);
  res.status(201).json({ message: 'OTP sent', userId: user._id });
}

/** POST /api/auth/verify-otp — verifies email and activates account. */
export async function verifyOtp(req, res) {
  const { email, code } = req.body;
  const user = await User.findOne({ email }).select('+otp');
  if (!user || !user.otp?.code) return res.status(400).json({ error: 'Invalid request' });
  if (user.otp.code !== code || user.otp.expiresAt < new Date()) {
    return res.status(400).json({ error: 'Invalid or expired code' });
  }
  user.isVerified = true;
  user.otp = undefined;
  await user.save();
  await Email.welcome(user.email, user.name);
  sendAuth(res, user, 200);
}

/** POST /api/auth/login */
export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  if (!user.isVerified) return res.status(403).json({ error: 'Please verify your email' });
  user.lastLoginAt = new Date();
  await user.save();
  sendAuth(res, user);
}

/** POST /api/auth/google — verify Google ID token, upsert user. */
export async function googleAuth(req, res) {
  const { credential } = req.body;
  const ticket = await googleClient.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  });
  const { email, name, picture } = ticket.getPayload();
  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({
      name, email, avatar: picture, provider: 'google', isVerified: true,
    });
    await Email.welcome(email, name);
  }
  sendAuth(res, user);
}

/** POST /api/auth/forgot-password */
export async function forgotPassword(req, res) {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (user) {
    const token = crypto.randomBytes(32).toString('hex');
    user.resetToken = { token, expiresAt: new Date(Date.now() + 30 * 60 * 1000) };
    await user.save();
    await Email.resetPassword(email, `${process.env.CLIENT_URL}/reset-password?token=${token}`);
  }
  // Always 200 to avoid user enumeration
  res.json({ message: 'If that email exists, a reset link was sent' });
}

/** POST /api/auth/reset-password */
export async function resetPassword(req, res) {
  const { token, password } = req.body;
  const user = await User.findOne({ 'resetToken.token': token }).select('+resetToken');
  if (!user || user.resetToken.expiresAt < new Date()) {
    return res.status(400).json({ error: 'Invalid or expired token' });
  }
  user.password = password;
  user.resetToken = undefined;
  await user.save();
  res.json({ message: 'Password updated' });
}

/** POST /api/auth/logout */
export function logout(req, res) {
  res.clearCookie('token').json({ message: 'Logged out' });
}

/** GET /api/auth/me */
export function me(req, res) {
  res.json({ user: req.user });
}
