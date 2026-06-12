import { Resend } from 'resend';
import nodemailer from 'nodemailer';

/**
 * Email service with Resend as primary provider and Nodemailer (SMTP)
 * as a fallback. Templates are inlined for portability.
 */

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null;

const FROM = process.env.EMAIL_FROM || 'Meridian <hello@meridian.studio>';

async function send({ to, subject, html }) {
  if (resend) {
    return resend.emails.send({ from: FROM, to, subject, html });
  }
  if (transporter) {
    return transporter.sendMail({ from: FROM, to, subject, html });
  }
  console.log(`[email:dev] To: ${to} | ${subject}`);
}

const wrap = (title, body) => `
  <div style="font-family:system-ui,sans-serif;max-width:560px;margin:auto;padding:32px;color:#0a0a0b">
    <h1 style="font-size:22px;margin:0 0 8px">${title}</h1>
    <div style="font-size:15px;line-height:1.6;color:#52525b">${body}</div>
    <hr style="border:none;border-top:1px solid #eee;margin:24px 0" />
    <p style="font-size:12px;color:#9ca3af">Meridian · Strategy. Innovation. Momentum.</p>
  </div>`;

export const Email = {
  welcome: (to, name) =>
    send({
      to,
      subject: 'Welcome to Meridian',
      html: wrap('Welcome aboard 👋', `Hi ${name}, your account is ready. We're excited to partner with you.`),
    }),

  otp: (to, code) =>
    send({
      to,
      subject: 'Your verification code',
      html: wrap('Verify your email', `Your code is <b style="font-size:24px;letter-spacing:4px">${code}</b>. It expires in 10 minutes.`),
    }),

  resetPassword: (to, link) =>
    send({
      to,
      subject: 'Reset your password',
      html: wrap('Password reset', `Click <a href="${link}">here</a> to reset your password. This link expires in 30 minutes.`),
    }),

  consultationConfirmed: (to, name, date) =>
    send({
      to,
      subject: 'Your consultation is confirmed',
      html: wrap('Consultation confirmed ✅', `Hi ${name}, your session is booked for ${date}. We'll send a reminder beforehand.`),
    }),

  consultationReminder: (to, name, date) =>
    send({
      to,
      subject: 'Reminder: your consultation',
      html: wrap('See you soon ⏰', `Hi ${name}, this is a reminder for your consultation on ${date}.`),
    }),

  quoteReceived: (to, name) =>
    send({
      to,
      subject: 'We received your quote request',
      html: wrap('Quote request received', `Hi ${name}, thanks for reaching out. Our team will respond within one business day.`),
    }),

  quoteStatus: (to, name, status) =>
    send({
      to,
      subject: `Quote update: ${status}`,
      html: wrap('Quote status update', `Hi ${name}, your request status is now <b>${status}</b>.`),
    }),
};
