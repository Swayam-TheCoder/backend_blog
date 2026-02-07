const express = require("express");
const Category = require("../models/Category");
const router = express.Router();

// Create Category
router.post("/create", async (req, res) => {
  const category = await Category.create(req.body);
  res.json(category);
});

// Get All Categories
router.get("/", async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

module.exports = router;
