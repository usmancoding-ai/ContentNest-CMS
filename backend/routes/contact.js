import express from "express";
import Contact from "../models/contact.js";
import { logError } from "../utils/logger.js"; // ✅ logger

const router = express.Router();

// POST /api/contact
router.post("/", async (req, res) => {
  try {
    const { inquiryType, name, email, subject, message } = req.body;

    if (!inquiryType || !name || !email || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newContact = new Contact({ inquiryType, name, email, subject, message });
    await newContact.save();

    res.status(201).json({ message: "Contact form submitted successfully" });
  } catch (err) {
    logError(err); // ✅ 
    res.status(500).json({ message: "Server error" });
  }
});

// GET all contacts
router.get("/", async (req, res) => {
  try {
    const data = await Contact.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    logError(err); // ✅ add logger
    res.status(500).json([]);
  }
});

export default router;