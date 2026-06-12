import { Router } from 'express';
import { body } from 'express-validator';
import * as auth from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.post(
  '/register',
  validate([
    body('name').trim().notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 8 }),
  ]),
  auth.register,
);
router.post('/verify-otp', auth.verifyOtp);
router.post('/login', validate([body('email').isEmail(), body('password').notEmpty()]), auth.login);
router.post('/google', auth.googleAuth);
router.post('/forgot-password', validate([body('email').isEmail()]), auth.forgotPassword);
router.post('/reset-password', auth.resetPassword);
router.post('/logout', auth.logout);
router.get('/me', protect, auth.me);

export default router;
