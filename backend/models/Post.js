const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  heading: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String }, // Store image URL
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Post', postSchema);