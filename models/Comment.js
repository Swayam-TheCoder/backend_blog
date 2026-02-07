const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  subject: String,
  comment: String,
  email: String,
  status: Boolean,

  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post"
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Comment", commentSchema);
