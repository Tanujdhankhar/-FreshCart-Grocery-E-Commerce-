const router = require('express').Router();
const { body } = require('express-validator');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

// All cart routes require authentication
router.use(auth);

const populateCart = (cart) =>
  cart.populate({ path: 'items.product', select: 'title image price unit stockBadge' });

// ── GET /api/cart ──────────────────────────────────────────────────────────────
router.get('/', async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
    await populateCart(cart);
    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
});

// ── POST /api/cart/items — add or increment ────────────────────────────────────
router.post(
  '/items',
  [
    body('productId').notEmpty().withMessage('productId is required.'),
    body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be a positive integer.'),
  ],
  validate,
  async (req, res, next) => {
    try {
      const { productId, quantity = 1 } = req.body;
      const product = await Product.findById(productId);
      if (!product || !product.isActive) {
        return res.status(404).json({ success: false, message: 'Product not found.' });
      }

      let cart = await Cart.findOne({ user: req.user._id });
      if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

      const idx = cart.items.findIndex((i) => i.product === productId);
      if (idx > -1) {
        cart.items[idx].quantity += Number(quantity);
      } else {
        cart.items.push({ product: productId, quantity: Number(quantity), priceAtAdd: product.price });
      }
      await cart.save();
      await populateCart(cart);
      res.json({ success: true, data: cart });
    } catch (err) {
      next(err);
    }
  }
);

// ── PUT /api/cart/items/:productId — set quantity ─────────────────────────────
router.put(
  '/items/:productId',
  [body('quantity').isInt({ min: 1 }).withMessage('Quantity must be a positive integer.')],
  validate,
  async (req, res, next) => {
    try {
      const cart = await Cart.findOne({ user: req.user._id });
      if (!cart) return res.status(404).json({ success: false, message: 'Cart not found.' });

      const idx = cart.items.findIndex((i) => i.product === req.params.productId);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Item not in cart.' });

      cart.items[idx].quantity = Number(req.body.quantity);
      await cart.save();
      await populateCart(cart);
      res.json({ success: true, data: cart });
    } catch (err) {
      next(err);
    }
  }
);

// ── DELETE /api/cart/items/:productId ─────────────────────────────────────────
router.delete('/items/:productId', async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found.' });

    cart.items = cart.items.filter((i) => i.product !== req.params.productId);
    await cart.save();
    await populateCart(cart);
    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
});

// ── DELETE /api/cart — clear entire cart ──────────────────────────────────────
router.delete('/', async (req, res, next) => {
  try {
    const cart = await Cart.findOneAndUpdate(
      { user: req.user._id },
      { items: [] },
      { new: true }
    );
    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
});

// ── POST /api/cart/validate-promo ─────────────────────────────────────────────
router.post(
  '/validate-promo',
  [body('code').trim().notEmpty().withMessage('Promo code is required.')],
  validate,
  async (req, res) => {
    const { code } = req.body;
    const promoCodes = {
      FRESH20: parseFloat(process.env.PROMO_FRESH20_DISCOUNT || '0.20'),
    };
    const discount = promoCodes[code.toUpperCase()];
    if (!discount) {
      return res.status(400).json({ success: false, message: 'Invalid promo code.' });
    }
    res.json({ success: true, code: code.toUpperCase(), discount, message: `${discount * 100}% discount applied!` });
  }
);

module.exports = router;
