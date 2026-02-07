const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  title: String,
  desc: String,
  status: Boolean,

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Author"
  },

  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Post", postSchema);
