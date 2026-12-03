import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json({ limit: '20kb' }));

const rsvpSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  phone: { type: String, trim: true, maxlength: 40, default: '' },
  attendance: { type: String, enum: ['yes', 'no'], required: true },
  guests: { type: Number, min: 1, max: 10, default: 1 },
  message: { type: String, trim: true, maxlength: 1000, default: '' },
  submittedAt: { type: Date, default: Date.now }
});
const RSVP = mongoose.model('RSVP', rsvpSchema);

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/rsvp', async (req, res) => {
  try {
    const { name, phone = '', attendance, guests = 1, message = '' } = req.body || {};
    if (!name?.trim() || !['yes', 'no'].includes(attendance)) {
      return res.status(400).json({ message: 'Please provide your name and attendance choice.' });
    }
    const entry = await RSVP.create({
      name: name.trim(), phone: phone.trim(), attendance,
      guests: Math.min(10, Math.max(1, Number(guests) || 1)),
      message: message.trim()
    });

    // Optional email notification. Configure SMTP values in .env.
    if (process.env.NOTIFY_EMAIL && process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      });
      await transporter.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        to: process.env.NOTIFY_EMAIL,
        subject: `Wedding RSVP: ${entry.name}`,
        text: [
          `Name: ${entry.name}`,
          `Phone: ${entry.phone || 'Not provided'}`,
          `Attendance: ${entry.attendance}`,
          `Guests: ${entry.guests}`,
          `Message: ${entry.message || '—'}`
        ].join('\n')
      });
    }
    res.status(201).json({ ok: true, message: 'Your RSVP has been received.' });
  } catch (error) {
    console.error('RSVP error:', error.message);
    res.status(500).json({ message: 'Could not save your RSVP. Please try again later.' });
  }
});

const PORT = process.env.PORT || 5000;
try {
  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI is missing. Add it to .env before starting the backend.');
  } else {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  }
  app.listen(PORT, () => console.log(`RSVP API running at http://localhost:${PORT}`));
} catch (error) {
  console.error('Backend startup failed:', error.message);
  process.exit(1);
}
