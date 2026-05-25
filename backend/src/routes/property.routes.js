const express = require('express');
const { z } = require('zod');

const Property = require('../models/Property');
const { requireAuth, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

// Public: search/list
router.get('/', async (req, res, next) => {
  try {
    const q = req.query.q;
    const city = req.query.city;
    const type = req.query.type;
    const minPrice = req.query.minPrice;
    const maxPrice = req.query.maxPrice;

    const filter = { status: 'active' };

    if (city) filter['address.city'] = city;
    if (type) filter.propertyType = type;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let query = Property.find(filter).sort({ createdAt: -1 });

    if (q) {
      query = query.find({ $text: { $search: q } });
    }

    const page = Math.max(1, Number(req.query.page || 1));
    const limit = Math.min(50, Math.max(1, Number(req.query.limit || 12)));
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      query.skip(skip).limit(limit),
      Property.countDocuments(filter)
    ]);

    res.json({
      items,
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const property = await Property.findOne({ _id: req.params.id });
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json({ property });
  } catch (err) {
    next(err);
  }
});

const createSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  price: z.number().positive(),
  propertyType: z.enum(['house', 'apartment', 'villa', 'condo', 'land', 'other']).optional(),
  bedrooms: z.number().int().min(0).optional(),
  bathrooms: z.number().int().min(0).optional(),
  areaSqFt: z.number().int().min(0).optional(),
  images: z.array(z.string().url()).optional(),
  address: z.object({
    street: z.string().optional().default(''),
    city: z.string().optional().default(''),
    state: z.string().optional().default(''),
    zip: z.string().optional().default('')
  }).optional()
});

function canManage() {
  return requireAuth;
}

router.post('/', canManage(), requireRole(['seller', 'agent', 'admin']), async (req, res, next) => {
  try {
    const parsed = createSchema.parse(req.body);
    const property = await Property.create({
      ...parsed,
      listedBy: req.user.id
    });
    res.status(201).json({ property });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', canManage(), requireRole(['seller', 'agent', 'admin']), async (req, res, next) => {
  try {
    const parsed = createSchema.partial().parse(req.body);

    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    if (req.user.role !== 'admin' && property.listedBy?.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    Object.assign(property, parsed);
    await property.save();

    res.json({ property });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', canManage(), requireRole(['seller', 'agent', 'admin']), async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    if (req.user.role !== 'admin' && property.listedBy?.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await property.deleteOne();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;

