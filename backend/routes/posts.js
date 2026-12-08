
import { Router } from "express";
import Post from "../models/post.js";
import multer from "multer";
import fs from "fs";
import cloudinary from "../cloudinary.js";
import Token from "../models/token.js";
import { sendNotification } from "../utils/sendNotification.js";
import Subscriber from "../models/subscriber.js";
import { logError } from "../utils/logger.js";
import { google } from 'googleapis';



async function sendToGoogleIndexing(postUrl) {
  try {
    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n');

    const jwtClient = new google.auth.JWT(
      clientEmail,
      null,
      privateKey,
      ['https://www.googleapis.com/auth/indexing']
    );

    await jwtClient.authorize();

    const indexing = google.indexing('v3');
    const response = await indexing.urlNotifications.publish({
      auth: jwtClient,
      requestBody: {
        url: postUrl,
        type: 'URL_UPDATED',
      },
    });

    console.log('Google Indexing Success:', response.data);
  } catch (error) {
    console.error('Google Indexing Error:', error.message);
  }
}

const storage = multer.memoryStorage();

const upload = multer({ storage });
const router = Router();

// ================= CREATE POST =================
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const existing = await Post.findOne({ slug: req.body.slug });

    if (existing) {
      return res.status(400).json({ error: "Post already exists" });
    }

    let imageUrl = "";

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "posts" },
          (error, res) => {
            if (error) reject(error);
            else resolve(res);
          }
        );
        stream.end(req.file.buffer);
      });

      imageUrl = result.secure_url;
    }

    let tags = [];
    if (req.body.tags) {
      try {
        tags = typeof req.body.tags === "string" ? JSON.parse(req.body.tags) : req.body.tags;
      } catch (e) {
        tags = req.body.tags.split(",").map(t => t.trim());
      }
    }

    tags = tags.map(t => t.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, ""));
    if (!Array.isArray(tags)) tags = [tags];

    const newPost = new Post({
      title: req.body.title,
      description: req.body.description,
      details: req.body.details || "", 
      category: req.body.category,
      tags: tags, 
      image: imageUrl,
      slug: req.body.slug,
      metaTitle: req.body.metaTitle,
      metaDescription: req.body.metaDescription,
      metaKeywords: req.body.metaKeywords,
      isBreaking: req.body.isBreaking === "true",
      isFeatured: req.body.isFeatured === "true",
    });

    const savedPost = await newPost.save();

    const postLink = `https://contentnest.blog/posts/${savedPost.slug}`;

    try {
      const subscribers = await Subscriber.find();
      const subscriberEmails = subscribers.map(sub => ({ email: sub.email }));

      await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.BREVO_API_KEY,
        },
        body: JSON.stringify({
          sender: {
            email: "info@contentnest.blog",
            name: "ContentNest"
          },
          to: [{ email: "info@contentnest.blog" }],
          bcc: subscriberEmails,
          subject: savedPost.title,
          htmlContent: `
            <div style="font-family: Arial, sans-serif; max-width:700px; margin:auto;">
              <div style="background:#ffffff; border:1px solid #e6e6e6; border-radius:12px; overflow:hidden; box-shadow:0 2px 10px rgba(0,0,0,0.05);">
                <div style="text-align:center; padding:18px; border-bottom:1px solid #eee;">
                  <img src="https://res.cloudinary.com/dmiacxpbp/image/upload/v1776629945/COTETEST_z50slq.png" style="max-width:140px; height:auto; object-fit:contain;" />
                </div>
                ${savedPost.image ? `<div><img src="${savedPost.image}" style="width:100%; height:auto; display:block;" /></div>` : ""}
                <div style="padding:20px;">
                  <h2 style="text-align:center; color:#222; font-size:22px; margin-bottom:12px;">${savedPost.title}</h2>
                  <p style="font-size:15px; line-height:1.7; color:#555; text-align:justify;">${savedPost.description || ""}</p>
                  <div style="text-align:center; margin-top:22px;">
                    <a href="${postLink}" style="background:#000; color:#fff; padding:12px 22px; text-decoration:none; border-radius:6px; display:inline-block; font-weight:bold;">Read Full Article</a>
                  </div>
                </div>
                <div style="text-align:center; padding:12px; font-size:12px; color:#888; background:#fafafa; border-top:1px solid #eee;">© ContentNest</div>
              </div>
            </div>
          `
        }),
      });
    } catch (err) {
      logError(err);
    }

    sendToGoogleIndexing(postLink);

    try {
      const allTokens = await Token.find({});
      const tokens = allTokens.map(item => item.token);
      await sendNotification(tokens, "New Post Added", savedPost.title, postLink);
    } catch (pushErr) {
      console.error("Push Notification Error:", pushErr.message);
    }

    res.status(201).json(savedPost);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message,
      full: err
    });
  }
});





// ================= UPDATE POST =================
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const cleanDetails = req.body.details;

let tags = [];
if (req.body.tags) {
  try {
    // Agar frontend se stringify ho kar aaya hai (JSON format)
    tags = typeof req.body.tags === "string" ? JSON.parse(req.body.tags) : req.body.tags;
  } catch (e) {
    // Agar normal string hai (comma separated), toh array bana do
    tags = req.body.tags.split(",").map(t => t.trim());
  }
}
tags = tags.map(t => t.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, ""));
if (!Array.isArray(tags)) tags = [tags];

    const data = {
      title: req.body.title,
      description: req.body.description,
      details: cleanDetails,
      category: req.body.category,
      tags: tags,
      metaTitle: req.body.metaTitle,
      metaDescription: req.body.metaDescription,
      metaKeywords: req.body.metaKeywords,
      isBreaking: req.body.isBreaking === "true" || req.body.isBreaking === true,
      isFeatured: req.body.isFeatured === "true" || req.body.isFeatured === true,
    };

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "posts" }, 
          (error, res) => {
            if (error) reject(error);
            else resolve(res);
          }
        );
        stream.end(req.file.buffer);
      });

      data.image = result.secure_url;
    }

    const updatedPost = await Post.findByIdAndUpdate(req.params.id, data, { new: true });

    res.json(updatedPost);

  } catch (err) {
    logError(err);
    res.status(500).json({ error: err.message });
  }
});

// ================= GET ALL =================
router.get("/dashboard-list", async (req, res) => {
  try {
    const posts = await Post.find({ status: "published" });
    res.json(posts);
  } catch (err) {
    logError(err);
    res.status(500).json({ message: "Error fetching posts" });
  }
});


router.get("/", async (req, res) => {
  try {
    const posts = await Post.find({ status: "published" })
                            .select("title slug description image category isBreaking isFeatured createdAt status")
                            .sort({ createdAt: -1 })
                            

    res.json(posts);
  }
  catch (err) {
    logError(err);
    res.status(500).json({ message: "Error fetching posts" });
  }
});


router.put("/:id/restore", async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, { status: "published" }, { new: true });
    res.json(post);
  } catch (err) {
    logError(err);
    res.status(500).json({ message: "Failed to restore post" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, { status: "trash" }, { new: true });
    res.json(post);
  } catch (err) {
    logError(err);
    res.status(500).json({ message: "Error deleting post" });
  }
});

router.get("/posts-most-read", async (req, res) => {
  try {
    const posts = await Post.find().sort({ views: -1 }).limit(5);
    res.json(posts);
  } catch (err) {
    logError(err);
  }
});



router.delete("/:id/permanent", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (post?.image) {
      const urlParts = post.image.split("/");
      const publicId = urlParts[urlParts.length - 1].split(".")[0];
      await cloudinary.uploader.destroy(publicId);
    }

    await Post.findByIdAndDelete(req.params.id);

    res.json({ message: "Post deleted" });

  } catch (err) {
    logError(err);
    res.status(500).json({ error: "Failed to permanently delete post" });
  }
});

router.get("/trash", async (req, res) => {
  try {
    const posts = await Post.find({ status: "trash" });
    res.json(posts);
  } catch (err) {
    logError(err);
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug });
    res.json(post);
  } catch (err) {
    logError(err);
  }
});

router.post("/:slug/view", async (req, res) => {
  try {
    const post = await Post.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { views: 1 } },
      { new: true }
    );
    res.json(post);
  } catch (err) {
    logError(err);
  }
});

router.get("/tag/:slug", async (req, res) => {
  try {
    const posts = await Post.find({
      tags: {
        $elemMatch: {
          slug: req.params.slug
        }
      }
    });
    res.json(posts);
  } catch (err) {
    logError(err);
  }
});



// Update status (draft/published/pending)
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const post = await Post.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: "Failed to update status" });
  }
});



export default router;
