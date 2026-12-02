
import { Router } from "express";
import mongoose from "mongoose";
import Post from "../models/post.js";
import { logError } from "../utils/logger.js";

// 1. Schema: Simple rakhein
const tagsSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true }
  },
  { timestamps: true }
);

const Tags = mongoose.models.Tags || mongoose.model("Tags", tagsSchema);
const tagRouter = Router();

// ================= ADD TAG =================
tagRouter.post("/", async (req, res) => {
  try {
    const name = req.body.name?.trim(); // lowercase hata diya taake display name sahi rahe
    if (!name) return res.status(400).json({ error: "Tag name required" });

    const slug = name.toLowerCase().replace(/\s+/g, "-");  

    // Check agar tag pehle se hai
    const existingTag = await Tags.findOne({ slug });  
    if (existingTag) return res.status(400).json({ error: "Tag already exists" });  

    const newTag = await Tags.create({ name, slug });  
    res.status(201).json(newTag);
  } catch (err) {
    logError(err);
    res.status(500).json({ error: "Failed to add tag" });
  }
});

// ================= GET ALL TAGS =================
tagRouter.get("/", async (req, res) => {
  try {
    const tags = await Tags.find().sort({ name: 1 }); // Alphabetical order behtar rehta hai
    res.json(tags);
  } catch (err) {
    logError(err);
    res.status(500).json({ error: "Failed to fetch tags" });
  }
});

// ================= DELETE TAG =================
tagRouter.delete("/:id", async (req, res) => {
  try {
    const tag = await Tags.findById(req.params.id);
    if (!tag) return res.status(404).json({ error: "Tag not found" });

    const tagSlug = tag.slug;
    await Tags.findByIdAndDelete(req.params.id);  

    // Sabse bari ghalti yahan thi: 
    // Hum Post ke array se sirf wo slug nikalenge jo delete hua hai
    await Post.updateMany(  
      {},  
      { $pull: { tags: tagSlug } } // Agar tags array of strings hai toh aise likhein
    );  

    res.json({ message: "Tag deleted successfully" });
  } catch (err) {
    logError(err);
    res.status(500).json({ error: "Failed to delete tag" });
  }
});

// ================= GET POSTS BY TAG (CORRECT SYNTAX) =================
// ================= GET POSTS BY TAG (CORRECT SYNTAX) =================
tagRouter.get("/posts/tag/:slug", async (req, res) => {
  try {
    const posts = await Post.find({
      tags: req.params.slug,   //  Yahan comma (,) zaroori tha
      status: "published"
    }) //  Yahan se semicolon (;) hata kar direct chaining karni hai:
    .select("title slug description image createdAt category status") 
    .sort({ createdAt: -1 }); 

    res.json(posts);
  } catch (err) {
    logError(err);
    res.status(500).json({ message: "Server Error" });
  }
});

export default tagRouter;
