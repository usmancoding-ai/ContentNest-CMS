



import express from "express";
import Subscription from "../models/subscription.js";
import { logError } from "../utils/logger.js"; // ✅ logger

const router = express.Router();

router.post("/subscribe", async (req, res) => {
  const sub = req.body;

  try {
    const exists = await Subscription.findOne({ endpoint: sub.endpoint });

    if (!exists) {
      await Subscription.create(sub);
    }

    res.status(201).json({ message: "Subscribed" });
  } catch (err) {
    logError(err); // ✅
    res.status(500).json({ error: "Server error" });
  }
});

export { router as pushRouter };