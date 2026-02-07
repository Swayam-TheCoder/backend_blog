const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  cat_name: String,
  cat_desc: String,
  status: Boolean,
  created: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Category", categorySchema);
