const express = require("express");
const Comment = require("../models/Comment");
const router = express.Router();

// Create Comment
router.post("/create", async (req, res) => {
  const comment = await Comment.create(req.body);
  res.json(comment);
});

// Get Comments with Post
router.get("/", async (req, res) => {
  const comments = await Comment.find().populate("post");
  res.json(comments);
});

module.exports = router;
