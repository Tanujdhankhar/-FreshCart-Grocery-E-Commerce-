const router = require('express').Router();
const { body } = require('express-validator');
const Subscriber = require('../models/Subscriber');
const validate = require('../middleware/validate');

// ── POST /api/newsletter/subscribe ────────────────────────────────────────────
router.post(
  '/subscribe',
  [body('email').isEmail().normalizeEmail().withMessage('Valid email required.')],
  validate,
  async (req, res, next) => {
    try {
      const { email } = req.body;
      const existing = await Subscriber.findOne({ email });
      if (existing) {
        return res.json({ success: true, message: 'You are already subscribed!' });
      }
      await Subscriber.create({ email });
      res.status(201).json({ success: true, message: 'Thanks for subscribing! 🌱' });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
