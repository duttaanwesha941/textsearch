import express from "express";
import Post from "../models/post.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const searchText = (req.query.q || "").trim();

  // If no query, show the search form
  if (!searchText) {
    return res.render("search");
  }

  try {
    // Case-insensitive partial search
    const results = await Post.find({
      $or: [
        { title: { $regex: searchText, $options: "i" } },
        { content: { $regex: searchText, $options: "i" } }
      ]
    });

    res.render("results", { posts: results, searchText });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

export default router;
