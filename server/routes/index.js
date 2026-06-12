import { Router } from 'express';
import authRoutes from './auth.routes.js';
import { protect, restrictTo } from '../middleware/auth.js';
import {
  Lead, Consultation, Post, Testimonial, Subscriber, User, Service,
} from '../models/index.js';
import { Email } from '../utils/email.js';

const router = Router();

router.use('/auth', authRoutes);

/* ----------------------------- Leads / Quotes ----------------------------- */
router.post('/quotes', async (req, res) => {
  const lead = await Lead.create({ ...req.body, source: 'quote-form' });
  await Email.quoteReceived(lead.email, lead.name);
  res.status(201).json({ lead });
});

/* ----------------------------- Consultations ------------------------------ */
router.post('/consultations', async (req, res) => {
  const c = await Consultation.create(req.body);
  await Email.consultationConfirmed(c.email, c.name, c.preferredDate || 'TBD');
  res.status(201).json({ consultation: c });
});

/* ------------------------------- Newsletter ------------------------------- */
router.post('/newsletter', async (req, res) => {
  const { email } = req.body;
  await Subscriber.updateOne({ email }, { email }, { upsert: true });
  res.status(201).json({ message: 'Subscribed' });
});

/* --------------------------------- Blog ----------------------------------- */
router.get('/posts', async (req, res) => {
  const { category, q } = req.query;
  const filter = { published: true };
  if (category && category !== 'All') filter.category = category;
  if (q) filter.title = { $regex: q, $options: 'i' };
  const posts = await Post.find(filter).sort('-createdAt').limit(50);
  res.json({ posts });
});
router.get('/posts/:slug', async (req, res) => {
  const post = await Post.findOneAndUpdate(
    { slug: req.params.slug },
    { $inc: { views: 1 } },
    { new: true },
  );
  if (!post) return res.status(404).json({ error: 'Not found' });
  res.json({ post });
});

/* ------------------------------- Services --------------------------------- */
router.get('/services', async (_req, res) => {
  res.json({ services: await Service.find({ published: true }) });
});

/* ------------------------------ Testimonials ------------------------------ */
router.get('/testimonials', async (_req, res) => {
  res.json({ testimonials: await Testimonial.find({ approved: true }) });
});

/* ------------------------------- Admin only ------------------------------- */
router.get('/admin/leads', protect, restrictTo('admin', 'manager'), async (_req, res) => {
  res.json({ leads: await Lead.find().sort('-createdAt').populate('owner', 'name') });
});

router.patch('/admin/leads/:id', protect, restrictTo('admin', 'manager', 'consultant'), async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (req.body.status) await Email.quoteStatus(lead.email, lead.name, req.body.status);
  res.json({ lead });
});

router.get('/admin/stats', protect, restrictTo('admin', 'manager'), async (_req, res) => {
  const [users, leads, consultations] = await Promise.all([
    User.countDocuments(),
    Lead.countDocuments(),
    Consultation.countDocuments(),
  ]);
  const byStatus = await Lead.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  res.json({ users, leads, consultations, funnel: byStatus });
});

router.get('/admin/users', protect, restrictTo('admin'), async (_req, res) => {
  res.json({ users: await User.find().sort('-createdAt') });
});

export default router;
