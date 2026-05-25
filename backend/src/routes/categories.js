const express  = require('express');
const Category = require('../models/Category');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/categories
router.get('/', async (_req, res) => {
  try {
    const cats = await Category.find().sort({ order: 1, name: 1 });
    res.json({ categories: cats.map(c => c.name) });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// POST /api/categories  (admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name?.trim()) return res.status(400).json({ message: 'กรุณาระบุชื่อหมวดหมู่' });
    const cat = await Category.create({ name: name.trim() });
    res.status(201).json({ category: cat });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'หมวดหมู่นี้มีอยู่แล้ว' });
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/categories/:name  (admin)
router.delete('/:name', protect, adminOnly, async (req, res) => {
  try {
    await Category.findOneAndDelete({ name: req.params.name });
    res.json({ message: 'ลบหมวดหมู่สำเร็จ' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
