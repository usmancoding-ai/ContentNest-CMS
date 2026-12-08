import express from "express";
import Contact from "../models/contact.js";
import { logError } from "../utils/logger.js";

const router = express.Router();

// POST /api/contact
router.post("/", async (req, res) => {
  try {
    const inquiryType = req.body?.inquiryType?.trim();
    const name = req.body?.name?.trim();
    const email = req.body?.email?.trim();
    const subject = req.body?.subject?.trim();
    const message = req.body?.message?.trim();

    if (!inquiryType || !name || !email || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await Contact.create({ inquiryType, name, email, subject, message });

    return res
      .status(201)
      .json({ message: "Contact form submitted successfully" });
  } catch (err) {
    logError(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// GET /api/contact
router.get("/", async (req, res) => {
  try {
    const data = await Contact.find().sort({ createdAt: -1 });
    return res.json(data);
  } catch (err) {
    logError(err);
    return res.status(500).json([]);
  }
});

export default router;