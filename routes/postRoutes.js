const express = require("express");
const Post = require("../models/Post");
const router = express.Router();

// Create Post
router.post("/create", async (req, res) => {
  const post = await Post.create(req.body);
  res.json(post);
});

// Get All Posts (Populate)
router.get("/", async (req, res) => {
  const posts = await Post.find()
    .populate("author")
    .populate("category");

  res.json(posts);
});

module.exports = router;
