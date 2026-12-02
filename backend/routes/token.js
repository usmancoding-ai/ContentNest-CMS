// Backend/routes/token.js
import express from "express";
import Token from "../models/token.js"; // agar Token model hai to
import { logError } from "../utils/logger.js";
const router = express.Router();

router.post("/save-token", async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) return res.status(400).json({ error: "Token required" });

    const exists = await Token.findOne({ token });
    if (!exists) {
      await Token.create({ token });
    }

    res.status(201).json({ message: "Token saved" });
  } catch (err) {
    logError(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;