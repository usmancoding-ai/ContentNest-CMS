import mongoose from "mongoose";
import express from "express";
import routes from "./routes/posts.js";
import cors from "cors";
import category from "./routes/category.js";
import tags from "./routes/tags.js";
import mediaRoutes from "./routes/media.js";
import adminRoutes from "./routes/admin.js"; // ✅ FIX
import webpush from "web-push";
import { pushRouter } from "./routes/push.js";
import contactRoute from "./routes/contact.js";
import tokenRoute from "./routes/token.js";
import dotenv from "dotenv";
import path from "path";
import subscribeRoute from "./routes/subscribe.js";
import { google } from "googleapis";
dotenv.config({ path: path.resolve("./.env"), override: true });

const app = express();


app.use(cors());
app.use(express.json());


// ================= YAHAN PASTE KAREIN =================
app.get("/api/test-direct-google", async (req, res) => {
  try {
    const email = process.env.GOOGLE_CLIENT_EMAIL;
    const rawKey = process.env.GOOGLE_PRIVATE_KEY;

    if (!email || !rawKey) {
      return res.status(400).json({ success: false, error: "Variables missing!" });
    }

    // Base64 se decode karein
    let decodedKey = Buffer.from(rawKey, 'base64').toString('utf-8');

    // Har kism ke slash-n ya line breaks ko saaf kar ke standard newline lagayein
    decodedKey = decodedKey.replace(/\\n/g, '\n').replace(/\r/g, '\n');

    // AGAR PHIR BHI RECOGNIZE NA HO, TO HUM DIRECT CREDENTIALS OBJECT PASS KARENGE
    const jwtClient = new google.auth.JWT({
      email: email,
      key: decodedKey,
      scopes: ["https://www.googleapis.com/auth/indexing"]
    });

    await jwtClient.authorize();

    await google.indexing("v3").urlNotifications.publish({
      auth: jwtClient,
      requestBody: {
        url: "https://contentnest.blog/posts/instant-api-test-123",
        type: "URL_UPDATED",
      },
    });

    return res.status(200).json({ 
      success: true, 
      message: "ALHAMDULILLAH! Google Indexing API is Working Perfectly!" 
    });

  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});
// =====================================================



// routes
app.use("/api/subscribe", subscribeRoute);
app.use("/api", tokenRoute);

app.use("/api/contact", contactRoute);
app.use("/api/auth", adminRoutes);
app.use("/api/posts", routes);
app.use("/api/category", category);
app.use("/api/tags", tags);
app.use("/api/media", mediaRoutes);
app.use("/api/push", pushRouter);

// DB connect

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log("Server running on port " + PORT);
    });
  })
  .catch((err) => {
    console.log("DB Error:", err);
  });
// VAPID
const PUBLIC_KEY = process.env.VAPID_PUBLIC_KEY;
const PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY;

webpush.setVapidDetails(
  "mailto:usmancodings@gmail.com",
  PUBLIC_KEY,
  PRIVATE_KEY
);

