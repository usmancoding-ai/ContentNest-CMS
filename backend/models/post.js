import mongoose from "mongoose";

const myschema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true },
  description: { type: String, required: true },
  details: { type: String, required: true },
  category: { type: String},
  image: { type: String },
 tags: { type: [String], lowercase: true },
 metaTitle: { type: String },          // <-- add here
  metaDescription: { type: String },    // <-- add here
  metaKeywords: {type: String},
  isBreaking: { type: Boolean, default: false },
isFeatured: { type: Boolean, default: false },

views: { type: Number, default: 0 },

  status: {
    type: String,
    enum: ["published", "draft", "pending", "trash"],
    default: "published"
  }

}, { timestamps: true });

// --- STEP 1: INDEXES HERE ---
myschema.index({ category: 1 });
myschema.index({ status: 1, createdAt: -1 });


const Post = mongoose.model("Post", myschema);
export default Post; 
