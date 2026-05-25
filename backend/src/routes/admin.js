const express = require('express');
const User    = require('../models/User');
const Menu    = require('../models/Menu');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();
router.use(protect, adminOnly);

// GET /api/admin/stats
router.get('/stats', async (_req, res) => {
  try {
    const [userCount, menuCount, menus] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Menu.countDocuments(),
      Menu.find({}, 'likes comments title userName image'),
    ]);
    const commentCount = menus.reduce((s, m) => s + m.comments.length, 0);
    const likeCount    = menus.reduce((s, m) => s + m.likes.length,    0);
    const topMenus     = [...menus]
      .sort((a, b) => b.likes.length - a.likes.length)
      .slice(0, 5)
      .map(m => ({ _id: m._id, title: m.title, userName: m.userName, image: m.image, likes: m.likes.length }));

    res.json({ userCount, menuCount, commentCount, likeCount, topMenus });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET /api/admin/users
router.get('/users', async (_req, res) => {
  try {
    const users = await User.find({ role: 'user' }).sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'ไม่พบผู้ใช้' });
    if (user.role === 'admin') return res.status(403).json({ message: 'ไม่สามารถลบ Admin' });
    await user.deleteOne();
    await Menu.deleteMany({ userId: req.params.id });
    res.json({ message: 'ลบสมาชิกสำเร็จ' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET /api/admin/menus
router.get('/menus', async (_req, res) => {
  try {
    const menus = await Menu.find().sort({ createdAt: -1 });
    res.json({ menus });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET /api/admin/comments
router.get('/comments', async (_req, res) => {
  try {
    const menus    = await Menu.find({}, 'title comments');
    const comments = menus.flatMap(m =>
      m.comments.map(c => ({ ...c.toObject(), menuId: m._id, menuTitle: m.title }))
    );
    res.json({ comments });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
