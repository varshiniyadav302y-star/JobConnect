
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const SkillProfile = require("../models/SkillProfile");

// Get a user's skill profile
router.get("/:userId", async (req, res) => {
  try {
    const profile = await SkillProfile.findOne({
      userId: req.params.userId,
    });

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create or update a skill profile
router.post("/", async (req, res) => {
  try {
    const {
      userId,
      skills,
      experienceLevel,
      yearsOfExperience,
      preferredRoles,
      careerGoals,
    } = req.body;

    let profile = await SkillProfile.findOne({ userId });

    const profileData = {
      skills,
      experienceLevel,
      yearsOfExperience,
      preferredRoles,
      careerGoals,
    };

    if (profile) {
      Object.assign(profile, profileData);
    } else {
      profile = new SkillProfile({
        userId,
        ...profileData,
      });
    }

    await profile.save();

    res.json({
      message: "Skill profile saved successfully!",
      profile,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Save or replace a candidate's learning roadmap
router.put("/roadmap/:userId", async (req, res) => {
  try {
    const { learningRoadmap } = req.body;

    if (!Array.isArray(learningRoadmap)) {
      return res.status(400).json({
        message: "Learning roadmap must be an array",
      });
    }

    const profile = await SkillProfile.findOneAndUpdate(
      { userId: req.params.userId },
      { $set: { learningRoadmap } },
      { new: true, runValidators: true }
    );

    if (!profile) {
      return res.status(404).json({
        message: "Skill profile not found",
      });
    }

    res.json({
      message: "Learning roadmap saved successfully!",
      learningRoadmap: profile.learningRoadmap,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark a roadmap task as completed or incomplete
router.patch("/roadmap/:userId/:roadmapId", async (req, res) => {
  try {
    const { completed } = req.body;
    const { userId, roadmapId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(roadmapId)) {
      return res.status(400).json({
        message: "Invalid roadmap task ID",
      });
    }

    if (typeof completed !== "boolean") {
      return res.status(400).json({
        message: "Completed must be true or false",
      });
    }

    const profile = await SkillProfile.findOneAndUpdate(
      {
        userId,
        "learningRoadmap._id": roadmapId,
      },
      {
        $set: {
          "learningRoadmap.$.completed": completed,
        },
      },
      { new: true }
    );

    if (!profile) {
      return res.status(404).json({
        message: "Roadmap task or skill profile not found",
      });
    }

    res.json({
      message: "Roadmap progress updated successfully!",
      learningRoadmap: profile.learningRoadmap,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
