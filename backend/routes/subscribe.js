


import { logError } from "../utils/logger.js";
import express from "express";
import Subscriber from "../models/subscriber.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { email } = req.body;

    const exists = await Subscriber.findOne({ email });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Already subscribed"
      });
    }

    // SAVE IN DB
    await Subscriber.create({ email });

    // SAVE IN BREVO
    await fetch("https://api.brevo.com/v3/contacts", {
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

    res.json({
      success: true,
      message: "Subscribed Successfully"
    });

  } catch (error) {
    logError(err);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
