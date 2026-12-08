import express from "express";
import Subscription from "../models/subscription.js";
import { logError } from "../utils/logger.js";

const router = express.Router();

router.post("/subscribe", async (req, res) => {
  const sub = req.body;

  if (!sub?.endpoint) {
    return res.status(400).json({ error: "Invalid subscription object" });
  }

  try {
    const exists = await Subscription.findOne({ endpoint: sub.endpoint });

    if (!exists) {
      await Subscription.create(sub);
    }

    return res.status(201).json({ message: "Subscribed" });
  } catch (err) {
    logError(err);
    return res.status(500).json({ error: "Server error" });
  }
});

export { router as pushRouter };