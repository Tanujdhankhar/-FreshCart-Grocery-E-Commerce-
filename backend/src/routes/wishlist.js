const router = require('express').Router();
const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

router.use(auth);

// ── GET /api/wishlist ──────────────────────────────────────────────────────────
router.get('/', async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) wishlist = await Wishlist.create({ user: req.user._id, products: [] });
    res.json({ success: true, data: wishlist.products });
  } catch (err) {
    next(err);
  }
});

// ── POST /api/wishlist/:productId — toggle ─────────────────────────────────────
router.post('/:productId', async (req, res, next) => {
  try {
    const { productId } = req.params;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });

    let wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) wishlist = await Wishlist.create({ user: req.user._id, products: [] });

    const idx = wishlist.products.indexOf(productId);
    if (idx > -1) {
      wishlist.products.splice(idx, 1); // remove
    } else {
      wishlist.products.push(productId); // add
    }
    await wishlist.save();
    res.json({ success: true, data: wishlist.products, wishlisted: idx === -1 });
  } catch (err) {
    next(err);
  }
});

// ── DELETE /api/wishlist/:productId ───────────────────────────────────────────
router.delete('/:productId', async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) return res.status(404).json({ success: false, message: 'Wishlist not found.' });
    wishlist.products = wishlist.products.filter((p) => p !== req.params.productId);
    await wishlist.save();
    res.json({ success: true, data: wishlist.products });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
