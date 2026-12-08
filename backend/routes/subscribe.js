import express from "express";
import Subscriber from "../models/subscriber.js";
import { logError } from "../utils/logger.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const exists = await Subscriber.findOne({ email });
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Already subscribed",
      });
    }

    await Subscriber.create({ email });

    const brevoRes = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": process.env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        email,
        listIds: [2],
        updateEnabled: true,
      }),
    });

    if (!brevoRes.ok) {
      const brevoErr = await brevoRes.text();
      throw new Error(`Brevo API error (${brevoRes.status}): ${brevoErr}`);
    }

    return res.json({
      success: true,
      message: "Subscribed Successfully",
    });
  } catch (error) {
    logError(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;