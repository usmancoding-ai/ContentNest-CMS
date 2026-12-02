import mongoose from "mongoose";
import Post from "./models/post.js";
import sanitizeHtml from "sanitize-html";
import dotenv from "dotenv";
import { logError } from "./utils/logger.js"; // ✅ logger

dotenv.config();

const mongoURI = process.env.MONGO_URI;

async function cleanOldPosts() {
  try {
    await mongoose.connect(mongoURI);

    const posts = await Post.find({});

    for (const post of posts) {
      let cleanDetails = sanitizeHtml(post.details, {
        allowedTags: ["p", "h2", "h3", "strong", "em", "br"],
        allowedAttributes: {}
      });

      cleanDetails = cleanDetails.replace(/<p>\s*list of \d+ items\s*<\/p>/gi, "");
      cleanDetails = cleanDetails.replace(/<p>\s*list \d+ of \d+\s*<\/p>/gi, "");
      cleanDetails = cleanDetails.replace(/<h3>\s*list \d+ of \d+\s*<\/h3>/gi, "");
      cleanDetails = cleanDetails.replace(/<p>\s*end of list\s*<\/p>/gi, "");

      cleanDetails = cleanDetails.trim();

      post.details = cleanDetails;
      await post.save();
    }

    await mongoose.disconnect();
  } catch (err) {
    logError(err); // ✅ 
    await mongoose.disconnect();
  }
}

cleanOldPosts();