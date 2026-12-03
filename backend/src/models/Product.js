const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    _id: { type: String }, // slug like "deal-1", "prod-spinach"
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: '' },
    producer: { type: String, default: '' },
    price: { type: Number, required: true },
    originalPrice: { type: Number, default: null },
    discountBadge: { type: String, default: null },
    department: {
      type: String,
      enum: ['produce', 'dairy-bakery', 'snacks-beverages', 'pantry', 'meat-seafood', 'personal-care', 'all'],
      default: 'all',
    },
    stapleCat: { type: String, default: null },
    badges: [{ type: String }],
    image: { type: String, default: '' },
    alt: { type: String, default: '' },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    stockBadge: { type: String, default: null },
    unit: { type: String, default: 'each' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, _id: false } // _id is provided as string slug
);

// Text search index
productSchema.index({ title: 'text', subtitle: 'text', producer: 'text' });
productSchema.index({ department: 1 });
productSchema.index({ price: 1 });

module.exports = mongoose.model('Product', productSchema);
