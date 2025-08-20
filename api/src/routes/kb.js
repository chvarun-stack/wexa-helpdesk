const express = require("express");
const Article = require("../models/Article");
const auth = require("../middleware/auth");

const router = express.Router();

// CREATE article (Admin only)
router.post("/", auth("admin"), async (req, res) => {
  try {
    const { title, body, tags, status } = req.body;
    const article = new Article({ title, body, tags, status });
    await article.save();
    res.status(201).json(article);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// SEARCH articles (all roles)
router.get("/", auth(), async (req, res) => {
  try {
    const query = req.query.query || "";
    const articles = await Article.find({
      $or: [
        { title: new RegExp(query, "i") },
        { body: new RegExp(query, "i") }
      ],
      status: "published"
    });
    res.json(articles);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE article (Admin only)
router.put("/:id", auth("admin"), async (req, res) => {
  try {
    const updated = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE article (Admin only)
router.delete("/:id", auth("admin"), async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
