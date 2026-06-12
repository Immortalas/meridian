import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const { Schema, model, models } = mongoose;

/* ------------------------------- User ------------------------------- */
const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    phone: { type: String, trim: true },
    password: { type: String, minlength: 8, select: false },
    avatar: { type: String },
    provider: { type: String, enum: ['local', 'google', 'linkedin'], default: 'local' },
    role: { type: String, enum: ['user', 'consultant', 'manager', 'admin'], default: 'user' },
    isVerified: { type: Boolean, default: false },
    otp: { code: String, expiresAt: Date, select: false },
    resetToken: { token: String, expiresAt: Date, select: false },
    lastLoginAt: Date,
  },
  { timestamps: true },
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

/* ------------------------------- Lead ------------------------------- */
const leadSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    company: String,
    companySize: String,
    service: String,
    budget: String,
    details: String,
    source: { type: String, default: 'website' },
    status: {
      type: String,
      enum: ['new', 'qualified', 'proposal', 'won', 'lost'],
      default: 'new',
      index: true,
    },
    owner: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
);

/* --------------------------- Consultation --------------------------- */
const consultationSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    email: { type: String, required: true },
    service: String,
    preferredDate: Date,
    message: String,
    status: {
      type: String,
      enum: ['requested', 'confirmed', 'completed', 'cancelled'],
      default: 'requested',
    },
    consultant: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
);

/* ------------------------------ Service ----------------------------- */
const serviceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    tagline: String,
    icon: String,
    overview: String,
    benefits: [String],
    process: [{ step: String, detail: String }],
    faqs: [{ q: String, a: String }],
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);

/* ------------------------------- Blog ------------------------------- */
const postSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    excerpt: String,
    body: String,
    category: String,
    tags: [String],
    coverImage: String,
    author: { type: Schema.Types.ObjectId, ref: 'User' },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
  },
  { timestamps: true },
);

/* --------------------------- Testimonial ---------------------------- */
const testimonialSchema = new Schema(
  {
    quote: { type: String, required: true },
    name: { type: String, required: true },
    title: String,
    company: String,
    avatar: String,
    rating: { type: Number, min: 1, max: 5, default: 5 },
    videoUrl: String,
    approved: { type: Boolean, default: false },
  },
  { timestamps: true },
);

/* --------------------------- Subscriber ----------------------------- */
const subscriberSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    confirmed: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const User = models.User || model('User', userSchema);
export const Lead = models.Lead || model('Lead', leadSchema);
export const Consultation = models.Consultation || model('Consultation', consultationSchema);
export const Service = models.Service || model('Service', serviceSchema);
export const Post = models.Post || model('Post', postSchema);
export const Testimonial = models.Testimonial || model('Testimonial', testimonialSchema);
export const Subscriber = models.Subscriber || model('Subscriber', subscriberSchema);
