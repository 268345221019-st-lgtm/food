const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema(
  {
    userId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true },
    text:     { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const MenuSchema = new mongoose.Schema(
  {
    title:        { type: String, required: [true, 'กรุณาระบุชื่อเมนู'], trim: true },
    category:     { type: String, default: 'อื่นๆ' },
    budget:       { type: Number, default: 0, min: 0 },
    time:         { type: Number, default: 0, min: 0 },
    ingredients:  { type: String, default: '' },
    instructions: { type: String, default: '' },
    image:        { type: String, default: '🍛' },
    imageUrl:     { type: String, default: '' },
    userId:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName:     { type: String, required: true },
    likes:        [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    saved:        [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments:     [CommentSchema],
  },
  { timestamps: true }
);

// Full-text search index
MenuSchema.index({ title: 'text', ingredients: 'text' });

module.exports = mongoose.model('Menu', MenuSchema);
