import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { logError } from "../utils/logger.js";

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "assets" },
        (error, uploadResult) => {
          if (error) reject(error);
          else resolve(uploadResult);
        }
      );
      stream.end(req.file.buffer);
    });

    return res.json({ url: result.secure_url });
  } catch (err) {
    logError(err);
    return res.status(500).json({ error: "Upload failed", details: err.message });
  }
});

router.get("/all", async (req, res) => {
  try {
    const result = await cloudinary.api.resources({
      type: "upload",
      prefix: "assets/",
      max_results: 500,
    });

    return res.json(result.resources);
  } catch (err) {
    logError(err);
    return res.status(500).json({ error: "Failed to fetch media" });
  }
});

export default router;