// backend/routes/media.js
import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
// fs ki zaroorat nahi hai ab
import { logError } from "../utils/logger.js";

const router = express.Router();

// ✅ 1. Memory Storage setup (Vercel ke liye best)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Cloudinary config
cloudinary.config({
  cloud_name: "dmiacxpbp",
  api_key: "224124346946579",
  api_secret: "Pwi7O5msZuCw91cQ0zzYaFVKB38"
});

// ✅ 2. Upload endpoint (Updated for Memory Buffer)
router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Buffer se direct Cloudinary pe upload karne ka logic
    const uploadStream = () => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "assets" },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        stream.end(req.file.buffer); // req.file.path ki jagah buffer use ho raha haa
      });
    };

    const result = await uploadStream();
    res.json({ url: result.secure_url });

  } catch (err) {
    logError(err);
    res.status(500).json({ error: "Upload failed", details: err.message });
  }
});

// GET endpoint (Same rahega)
router.get("/all", async (req, res) => {
  try {
    const result = await cloudinary.api.resources({
      type: "upload",
      prefix: "assets/", // Sirf assets folder ki images dikhayega
      max_results: 500
    });
    res.json(result.resources);
  } catch (err) {
    logError(err);
    res.status(500).json({ error: "Failed to fetch media" });
  }
});

export default router;
