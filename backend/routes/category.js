import express, { Router } from 'express';
import mongoose from 'mongoose';
import Post from '../models/post.js';
import slugify from "slugify";
import { logError } from "../utils/logger.js";

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, unique: true },
}, { timestamps: true });

const Category = mongoose.model('Category', categorySchema);
const catRouter = Router();

catRouter.post('/', async (req, res) => {
  try {
    const slug = slugify(req.body.name, { lower: true });
    const newCategory = new Category({ name: req.body.name, slug });
    const savedCategory = await newCategory.save();
    res.status(201).json(savedCategory);
  } catch (err) {
    logError(err);
    res.status(500).json({ error: "Failed to add category" });
  }
});

// GET all categories
catRouter.get("/", async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    logError(err);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

// DELETE category
catRouter.delete("/:id", async (req, res) => {
  try {
    const postsUsing = await Post.find({ category: req.params.id });

    if (postsUsing.length > 0) {
      await Post.updateMany(
        { category: req.params.id },
        { $set: { category: defaultCategory._id } }
      );
    }

    await Category.findByIdAndDelete(req.params.id);

    res.json({ message: "Category deleted and posts reassigned to default" });

  } catch (err) {
    logError(err);
    res.status(500).json({ error: "Failed to delete category" });
  }
});

catRouter.get("/:slug", async (req, res) => {
  try {
    const { slug } = req.params;

    const category = await Category.findOne({ slug });
    if (!category)
      return res.status(404).json({ error: "Category not found" });

    const posts = await Post.find({
      category: category.name,
      status: "published"
    })
    .select("title slug description image createdAt category status")
    .sort({ createdAt: -1 });

    res.json(posts);

  } catch (err) {
    logError(err); 
    res.status(500).json({ error: "Failed to fetch posts for this category" });
  }
});

export default catRouter;
