import express from "express";
import Admin from "../models/admin.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { logError } from "../utils/logger.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const name = req.body?.name?.trim();
    const email = req.body?.email?.trim().toLowerCase();
    const password = req.body?.password;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const exist = await Admin.findOne({ email });
    if (exist) {
      return res
        .status(400)
        .json({ success: false, message: "Admin already exists" });
    }

    const admin = await Admin.create({ name, email, password });

    return res.status(201).json({
      success: true,
      message: "Admin created successfully",
      admin: { name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    logError(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const email = req.body?.email?.trim().toLowerCase();
    const password = req.body?.password;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email & Password required" });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
      admin: { name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    logError(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;