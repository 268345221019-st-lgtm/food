const express = require('express');
const multer  = require('multer');
const path    = require('path');
const Menu    = require('../models/Menu');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },

  filename: function (req, file, cb) {
    cb(
      null,
      Date.now() + path.extname(file.originalname)
    );
  },
});

const upload = multer({ storage });

// Multer — image upload
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename:    (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (_req, file, cb) => {
    /\.(jpe?g|png|webp)$/i.test(file.originalname)
      ? cb(null, true)
      : cb(new Error('อนุญาตเฉพาะไฟล์รูปภาพ (jpg, png, webp)'));
  },
});

// ── GET /api/menus  ?category=&search=&page=1&limit=20 ──────
router.get('/', async (req, res) => {
  try {
    const { category, search, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (category && category !== 'ทั้งหมด') filter.category = category;
    if (search) filter.$text = { $search: search };

    const [menus, total] = await Promise.all([
      Menu.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit)),
      Menu.countDocuments(filter),
    ]);
    res.json({ menus, total, page: Number(page) });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── GET /api/menus/:id ──────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ message: 'ไม่พบเมนู' });
    res.json({ menu });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── POST /api/menus ─────────────────────────────────────────
router.post('/', protect, upload.single('imageFile'), async (req, res) => {
  try {
    const { title, category, budget, time, ingredients, instructions } = req.body;

    const menu = await Menu.create({
      title,
      category,

      budget: Number(budget) || 0,
      time: Number(time) || 0,

      ingredients,
      instructions,

      image: req.file
        ? `/uploads/${req.file.filename}`
        : "",

      userId: req.user._id,
      userName: req.user.name,
    });

    res.status(201).json({ menu });

  } catch (err) {
    res.status(400).json({
      message: err.message
    });
  }
});

// ── PUT /api/menus/:id ──────────────────────────────────────
router.put('/:id', protect, upload.single('imageFile'), async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ message: 'ไม่พบเมนู' });

    const isOwner = menu.userId.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin')
      return res.status(403).json({ message: 'ไม่มีสิทธิ์แก้ไขเมนูนี้' });

    const fields = ['title','category','budget','time','ingredients','instructions','image'];
    fields.forEach(f => { if (req.body[f] !== undefined) menu[f] = req.body[f]; });
    if (req.file) menu.imageUrl = `/uploads/${req.file.filename}`;

    await menu.save();
    res.json({ menu });
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// ── DELETE /api/menus/:id ───────────────────────────────────
router.delete('/:id', protect, async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ message: 'ไม่พบเมนู' });

    const isOwner = menu.userId.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin')
      return res.status(403).json({ message: 'ไม่มีสิทธิ์ลบเมนูนี้' });

    await menu.deleteOne();
    res.json({ message: 'ลบเมนูสำเร็จ' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── POST /api/menus/:id/like ────────────────────────────────
router.post('/:id/like', protect, async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ message: 'ไม่พบเมนู' });
    const uid = req.user._id;
    menu.likes.includes(uid) ? menu.likes.pull(uid) : menu.likes.push(uid);
    await menu.save();
    res.json({ likes: menu.likes });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── POST /api/menus/:id/save ────────────────────────────────
router.post('/:id/save', protect, async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ message: 'ไม่พบเมนู' });
    const uid = req.user._id;
    menu.saved.includes(uid) ? menu.saved.pull(uid) : menu.saved.push(uid);
    await menu.save();
    res.json({ saved: menu.saved });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── POST /api/menus/:id/comments ────────────────────────────
router.post('/:id/comments', protect, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text?.trim()) return res.status(400).json({ message: 'กรุณาระบุข้อความ' });
    const menu = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ message: 'ไม่พบเมนู' });
    menu.comments.push({ userId: req.user._id, userName: req.user.name, text });
    await menu.save();
    res.status(201).json({ comments: menu.comments });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── DELETE /api/menus/:id/comments/:cId ─────────────────────
router.delete('/:id/comments/:cId', protect, async (req, res) => {
  try {
    const menu    = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ message: 'ไม่พบเมนู' });
    const comment = menu.comments.id(req.params.cId);
    if (!comment) return res.status(404).json({ message: 'ไม่พบความคิดเห็น' });

    const isOwner = comment.userId.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin')
      return res.status(403).json({ message: 'ไม่มีสิทธิ์ลบความคิดเห็นนี้' });

    comment.deleteOne();
    await menu.save();
    res.json({ message: 'ลบความคิดเห็นสำเร็จ' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
