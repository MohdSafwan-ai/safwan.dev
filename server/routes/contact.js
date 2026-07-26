const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// POST /api/contact — Submit a contact message
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // If MongoDB is not connected, just log and return success
    if (!process.env.MONGO_URI || process.env.MONGO_URI === 'your_mongodb_connection_string') {
      console.log('📧 Contact form submission (MongoDB not connected):', { name, email, message });
      return res.status(201).json({
        success: true,
        message: 'Message received! (Database not configured yet)',
        data: { name, email, message },
      });
    }

    const contact = await Contact.create({ name, email, message });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: contact,
    });
  } catch (error) {
    console.error('Contact form error:', error.message);
    res.status(500).json({ error: 'Server error. Please try again later.' });
  }
});

// GET /api/contact — Get all messages (for admin use)
router.get('/', async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
