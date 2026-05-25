const express = require('express');
const { z } = require('zod');

const ContactMessage = require('../models/ContactMessage');

const router = express.Router();

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1),
  propertyId: z.string().optional()
});

router.post('/', async (req, res, next) => {
  try {
    const parsed = contactSchema.parse(req.body);

    const msg = await ContactMessage.create({
      name: parsed.name,
      email: parsed.email,
      message: parsed.message,
      propertyId: parsed.propertyId
    });

    res.status(201).json({ message: 'Message received', id: msg._id.toString() });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

