const fs = require("fs");
const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");

const router = express.Router();

const CandidateProfile = require("../models/CandidateProfile");

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "../uploads");

    fs.mkdirSync(uploadPath, { recursive: true });

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(
      null,
      uniqueName + path.extname(file.originalname).toLowerCase()
    );
  },
});
// Allow PDF files only
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const isPdf =
      path.extname(file.originalname).toLowerCase() === ".pdf" &&
      file.mimetype === "application/pdf";

    if (isPdf) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  },
});

// Get candidate profile
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    let profile = await CandidateProfile.findOne({ userId });

    if (!profile) {
      profile = await CandidateProfile.create({ userId });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching candidate profile",
      error: error.message,
    });
  }
});

// Create or update candidate profile
router.put("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const allowedFields = [
      "fullName",
      "phone",
      "location",
      "education",
      "college",
      "graduationYear",
      "skills",
      "experience",
      "resume",
      "about",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const profile = await CandidateProfile.findOneAndUpdate(
      { userId },
      { $set: updates, $setOnInsert: { userId } },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      message: "Candidate profile saved successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating candidate profile",
      error: error.message,
    });
  }
});

// Upload candidate resume
router.post("/:userId/resume", (req, res) => {
  upload.single("resume")(req, res, async (error) => {
    try {
      if (error) {
        return res.status(400).json({ message: error.message });
      }

      const { userId } = req.params;

      if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }

      if (!req.file) {
        return res.status(400).json({ message: "Please select a PDF file" });
      }

      const resumePath = `/uploads/${req.file.filename}`;

      const profile = await CandidateProfile.findOneAndUpdate(
        { userId },
        { $set: { resume: resumePath }, $setOnInsert: { userId } },
        { new: true, upsert: true }
      );

      res.status(200).json({
        message: "Resume uploaded successfully",
        resume: resumePath,
        profile,
      });
    } catch (err) {
      res.status(500).json({
        message: "Error uploading resume",
        error: err.message,
      });
    }
  });
});

module.exports = router;
