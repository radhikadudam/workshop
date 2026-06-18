require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Enquiry = require('./models/Enquiry');

const app = express();

// ── Middleware ──────────────────────────────────────────────
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://workshop-rose-eight.vercel.app/', // update after deploy
  ],
}));
app.use(express.json());

// ── DB Connection ───────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 10000,
})
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.log('❌ MongoDB error:', err.message));

// ── Health check ────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'Kidrove Workshop API is running 🚀' });
});

// ── POST /api/enquiry ───────────────────────────────────────
app.post('/api/enquiry', async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // Manual validation
    const errors = {};
    if (!name || name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Valid email is required';
    if (!phone || !/^[6-9]\d{9}$/.test(phone.trim())) errors.phone = 'Valid 10-digit phone number is required';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors,
      });
    }

    // Save to MongoDB
    const enquiry = await Enquiry.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
    });

    console.log('📩 New enquiry:', enquiry);

    return res.status(201).json({
      success: true,
      message: 'Registration submitted successfully! Our team will contact you within 24 hours.',
      data: {
        id: enquiry._id,
        name: enquiry.name,
        email: enquiry.email,
        workshop: enquiry.workshop,
        createdAt: enquiry.createdAt,
      },
    });

  } catch (err) {
    console.error('Error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
});

// ── GET /api/enquiries (admin view) ────────────────────────
app.get('/api/enquiries', async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json({ success: true, count: enquiries.length, data: enquiries });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Start server ────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
