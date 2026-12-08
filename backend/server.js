import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import routes from "./routes/posts.js";
import category from "./routes/category.js";
import tags from "./routes/tags.js";
import mediaRoutes from "./routes/media.js";
import adminRoutes from "./routes/admin.js";
import contactRoute from "./routes/contact.js";
import tokenRoute from "./routes/token.js";
import subscribeRoute from "./routes/subscribe.js";

dotenv.config({ path: path.resolve("./.env"), override: true });

const app = express();

app.use(cors());
app.use(express.json());



app.use("/api/subscribe", subscribeRoute);
app.use("/api", tokenRoute);
app.use("/api/contact", contactRoute);
app.use("/api/auth", adminRoutes);
app.use("/api/posts", routes);
app.use("/api/category", category);
app.use("/api/tags", tags);
app.use("/api/media", mediaRoutes);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log("Server running on port " + PORT);
    });
  })
  .catch((err) => {
    console.log("DB Error:", err);
  });