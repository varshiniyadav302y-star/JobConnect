const mongoose = require("mongoose");

const challengeSubmissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    challengeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Challenge",
      required: true,
    },

    answer: {
      type: String,
      required: true,
      trim: true,
    },

    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    feedback: {
      type: String,
      default: "Your submission is awaiting evaluation.",
    },

    strengths: {
      type: [String],
      default: [],
    },

    improvements: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: ["Submitted", "Evaluated", "Evaluation Failed"],
      default: "Submitted",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "ChallengeSubmission",
  challengeSubmissionSchema
);