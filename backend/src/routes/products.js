const router = require('express').Router();
const Product = require('../models/Product');

// ── GET /api/products ──────────────────────────────────────────────────────────
// Query params: department, search, sort, page, limit, staple
router.get('/', async (req, res, next) => {
  try {
    const { department, search, sort, page = 1, limit = 40, staple } = req.query;

    const filter = { isActive: true };
    if (department && department !== 'all') filter.department = department;
    if (staple) filter.stapleCat = staple;
    if (search) {
      filter.$text = { $search: search };
    }

    const sortMap = {
      'price-asc': { price: 1 },
      'price-desc': { price: -1 },
      'rating-desc': { rating: -1 },
      newest: { createdAt: -1 },
    };
    const sortOpt = sortMap[sort] || { createdAt: -1 };

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortOpt).skip(skip).limit(Number(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: products,
      pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) },
    });
  } catch (err) {
    next(err);
  }
});

// ── GET /api/products/deals ────────────────────────────────────────────────────
router.get('/deals', async (req, res, next) => {
  try {
    const deals = await Product.find({
      isActive: true,
      originalPrice: { $ne: null },
    }).sort({ createdAt: 1 }).limit(20);
    res.json({ success: true, data: deals });
  } catch (err) {
    next(err);
  }
});

// ── GET /api/products/staples ──────────────────────────────────────────────────
router.get('/staples', async (req, res, next) => {
  try {
    const staples = await Product.find({
      isActive: true,
      stapleCat: { $ne: null },
    }).sort({ createdAt: 1 }).limit(30);
    res.json({ success: true, data: staples });
  } catch (err) {
    next(err);
  }
});

// ── GET /api/products/:id ──────────────────────────────────────────────────────
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product || !product.isActive) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
