const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    address: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      zip: { type: String, default: '' }
    },
    price: { type: Number, required: true, min: 0 },
    propertyType: {
      type: String,
      enum: ['house', 'apartment', 'villa', 'condo', 'land', 'other'],
      default: 'house'
    },
    bedrooms: { type: Number, default: 0, min: 0 },
    bathrooms: { type: Number, default: 0, min: 0 },
    areaSqFt: { type: Number, default: 0, min: 0 },
    images: { type: [String], default: [] },
    listedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['active', 'sold', 'draft'], default: 'active' }
  },
  { timestamps: true }
);

// Simple text search on title/description + address fields
propertySchema.index({ title: 'text', description: 'text', 'address.city': 'text', 'address.state': 'text' });

module.exports = mongoose.model('Property', propertySchema);

