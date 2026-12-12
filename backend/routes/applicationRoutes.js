

const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// Submit Job Application
router.post("/apply", async (req, res) => {
  try {
    const { fullName, email, phone, resume, jobRole, company } = req.body;

    if (!fullName || !email || !phone || !resume || !jobRole || !company) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    const newApplication = new Application({
      fullName,
      email,
      phone,
      resume,
      jobRole,
      company
    });

    await newApplication.save();

    res.status(201).json({
      message: "Application submitted successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: "Application submission failed",
      error: error.message
    });
  }
});

// Get My Applications
router.get("/my-applications", async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({
        message: "Email is required"
      });
    }

    const applications = await Application.find({ email })
      .sort({ appliedAt: -1 });

    res.status(200).json(applications);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications",
      error: error.message
    });
  }
});

// Get All Applications (Admin Dashboard)
router.get("/all", async (req, res) => {
  try {
    const applications = await Application.find()
      .sort({ appliedAt: -1 });

    res.status(200).json(applications);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all applications",
      error: error.message
    });
  }
});

module.exports = router;
// Update Application Status
router.put("/status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Shortlisted",
      "Rejected",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status",
      });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.json({
      message: "Application status updated successfully!",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});