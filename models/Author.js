const mongoose = require("mongoose");

const authorSchema = new mongoose.Schema({
  fname: String,
  lname: String,
  email: { type: String, unique: true },
  password: String,
  status: Boolean,
  created: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Author", authorSchema);
