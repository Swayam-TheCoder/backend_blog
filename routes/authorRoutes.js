const express = require("express");
const Author = require("../models/Author");
const router = express.Router();

// Create Author
router.post("/create", async (req, res) => {
  const author = await Author.create(req.body);
  res.json(author);
});

// Get All Authors
router.get("/", async (req, res) => {
  const authors = await Author.find();
  res.json(authors);
});

module.exports = router;
