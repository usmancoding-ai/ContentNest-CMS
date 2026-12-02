import express from "express";
import Subscriber from "../models/subscriber.js";
const router = express.Router();
router.post("/", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email required",
      });
    }
    // check DB duplicate
    const alreadyExist = await Subscriber.findOne({ email });
    if (alreadyExist) {
      return res.status(400).json({
        success: false,
        message: "Already Subscribed",
      });
    }
    // save in DB
    const newSubscriber = new Subscriber({ email });
    await newSubscriber.save();
    // 🔥 ADD TO BREVO LIST
    await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": process.env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        email: email,
        listIds: [2], // your Brevo list ID
        updateEnabled: true,
      }),
    });
    return res.status(201).json({
      success: true,
      message: "Subscribed Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;