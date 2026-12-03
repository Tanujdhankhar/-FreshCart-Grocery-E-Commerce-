const router = require('express').Router();
const { body } = require('express-validator');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const User = require('../models/User');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

router.use(auth);

const FREE_DELIVERY_THRESHOLD = 45;
const DELIVERY_FEE = 4.99;

// ── POST /api/orders — place order from cart ───────────────────────────────────
router.post(
  '/',
  [
    body('deliveryLocation').optional().isString(),
    body('promoCode').optional().isString(),
  ],
  validate,
  async (req, res, next) => {
    try {
      const cart = await Cart.findOne({ user: req.user._id });
      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ success: false, message: 'Cart is empty.' });
      }

      // Populate to get current prices
      await cart.populate({ path: 'items.product', select: 'title image price isActive' });

      // Build order items (snapshot prices)
      const orderItems = cart.items.map((item) => ({
        productId: item.product._id,
        title: item.product.title,
        image: item.product.image,
        price: item.product.price,
        quantity: item.quantity,
      }));

      const subtotal = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

      // Apply promo
      let discountAmount = 0;
      let appliedPromo = null;
      if (req.body.promoCode) {
        const promoCodes = {
          FRESH20: parseFloat(process.env.PROMO_FRESH20_DISCOUNT || '0.20'),
        };
        const discount = promoCodes[req.body.promoCode.toUpperCase()];
        if (discount) {
          discountAmount = subtotal * discount;
          appliedPromo = req.body.promoCode.toUpperCase();
        }
      }

      const discountedSubtotal = subtotal - discountAmount;
      const deliveryFee = discountedSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
      const total = discountedSubtotal + deliveryFee;

      // Estimated delivery date (3-5 days from now)
      const eta = new Date();
      eta.setDate(eta.getDate() + 3);
      const estimatedDelivery = eta.toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric',
      });

      const order = await Order.create({
        user: req.user._id,
        items: orderItems,
        subtotal: parseFloat(subtotal.toFixed(2)),
        discountAmount: parseFloat(discountAmount.toFixed(2)),
        deliveryFee: parseFloat(deliveryFee.toFixed(2)),
        total: parseFloat(total.toFixed(2)),
        promoCode: appliedPromo,
        deliveryLocation: req.body.deliveryLocation || req.user.deliveryLocation,
        estimatedDelivery,
      });

      // Clear cart after successful order
      cart.items = [];
      await cart.save();

      // Award loyalty points (1 point per $1 spent)
      await User.findByIdAndUpdate(req.user._id, {
        $inc: { loyaltyPoints: Math.floor(total) },
      });

      res.status(201).json({ success: true, data: order });
    } catch (err) {
      next(err);
    }
  }
);

// ── GET /api/orders ────────────────────────────────────────────────────────────
router.get('/', async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
});

// ── GET /api/orders/:id ────────────────────────────────────────────────────────
router.get('/:id', async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
