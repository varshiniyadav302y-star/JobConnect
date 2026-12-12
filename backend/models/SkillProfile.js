
const mongoose = require("mongoose");

const skillProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    skills: {
      type: [String],
      default: [],
    },

    experienceLevel: {
      type: String,
      enum: ["Fresher", "Entry Level", "Intermediate", "Experienced"],
      default: "Fresher",
    },

    yearsOfExperience: {
      type: Number,
      default: 0,
      min: 0,
    },

    preferredRoles: {
      type: [String],
      default: [],
    },

    careerGoals: {
      type: String,
      default: "",
    },

    completedChallenges: {
      type: Number,
      default: 0,
    },

    // Personalized learning roadmap
    learningRoadmap: [
      {
        jobRole: {
          type: String,
          default: "",
        },
        skill: {
          type: String,
          required: true,
        },
        topics: {
          type: [String],
          default: [],
        },
        project: {
          type: String,
          default: "",
        },
        completed: {
          type: Boolean,
          default: false,
        },
      },
    ],
  },
  { timestamps: true }
);

const SkillProfile = mongoose.model(
  "SkillProfile",
  skillProfileSchema
);

module.exports = SkillProfile;
