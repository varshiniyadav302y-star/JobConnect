
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const path = require("path");
const authRoutes = require("./routes/authRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const jobRoutes = require("./routes/jobRoutes");
const skillProfileRoutes = require("./routes/skillProfileRoutes");
const challengeRoutes = require("./routes/challengeRoutes");
const candidateProfileRoutes = require("./routes/candidateProfileRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/skill-profile", skillProfileRoutes);
app.use("/api/challenges", challengeRoutes);
app.use("/api/candidate-profile", candidateProfileRoutes);

app.get("/", (req, res) => {
  res.send("JobConnect Backend is Running!");
});

const PORT = 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });
