const express = require("express");
const router = express.Router();
const Category = require("../models/Category");
const { requireAuth, isAdmin } = require("../middleware/auth");

router.get("/", requireAuth, async (req, res) => {
  const cats = await Category.find().lean();
  res.json(cats);
});

router.post("/", requireAuth, isAdmin, async (req, res) => {
  await Category.create({ name: req.body.name });
  res.redirect("/tasks");
});

module.exports = router;

