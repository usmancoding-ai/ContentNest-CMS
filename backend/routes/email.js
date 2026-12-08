import express from "express";
import Subscriber from "../models/subscriber.js";
import { logError } from "../utils/logger.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const email = req.body?.email?.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email required",
      });
    }

    const alreadyExist = await Subscriber.findOne({ email });
    if (alreadyExist) {
      return res.status(400).json({
        success: false,
        message: "Already Subscribed",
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
      const brevoError = await brevoRes.text();
      throw new Error(`Brevo API error (${brevoRes.status}): ${brevoError}`);
    }

    return res.status(201).json({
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