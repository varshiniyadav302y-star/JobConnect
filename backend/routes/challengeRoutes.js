
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const { GoogleGenAI } = require("@google/genai");

const Challenge = require("../models/Challenge");
const ChallengeSubmission = require("../models/ChallengeSubmission");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Get all challenges
router.get("/", async (req, res) => {
  try {
    const challenges = await Challenge.find().sort({
      createdAt: -1,
    });

    res.json(challenges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a new challenge
router.post("/", async (req, res) => {
  try {
    const challenge = new Challenge(req.body);
    const savedChallenge = await challenge.save();

    res.status(201).json(savedChallenge);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// AI evaluation helper
async function evaluateAnswer(challenge, answer) {
  const prompt = `
You are an expert technical interviewer evaluating a candidate's practical challenge.

CHALLENGE:
Title: ${challenge.title}
Job Role: ${challenge.jobRole}
Category: ${challenge.category}
Difficulty: ${challenge.difficulty}
Description: ${challenge.description}

Instructions:
${challenge.instructions.join("\n")}

Expected Output:
${challenge.expectedOutput}

Evaluation Criteria:
${challenge.evaluationCriteria.join("\n")}

CANDIDATE ANSWER:
${answer}

Evaluate the answer fairly based on the challenge requirements.
Do not award full marks for incomplete answers.
Do not assume functionality that the candidate has not demonstrated.
For code answers, consider correctness, completeness, quality and requirements.
For text answers, consider relevance and completeness.

Return ONLY valid JSON in this exact format:
{
  "score": 75,
  "feedback": "Brief overall feedback",
  "strengths": ["Strength 1", "Strength 2"],
  "improvements": ["Improvement 1", "Improvement 2"]
}

Score must be an integer from 0 to 100.
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  const result = JSON.parse(response.text);

  const score = Number(result.score);

  if (
    !Number.isInteger(score) ||
    score < 0 ||
    score > 100 ||
    typeof result.feedback !== "string" ||
    !Array.isArray(result.strengths) ||
    !Array.isArray(result.improvements)
  ) {
    throw new Error("AI returned an invalid evaluation.");
  }

  return {
    score,
    feedback: result.feedback,
    strengths: result.strengths.map(String),
    improvements: result.improvements.map(String),
  };
}

// Submit and evaluate a challenge
router.post("/submit", async (req, res) => {
  let submission;

  try {
    const { userId, challengeId, answer } = req.body;

    if (!userId || !challengeId || !answer?.trim()) {
      return res.status(400).json({
        message: "User ID, challenge ID and answer are required.",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(challengeId)
    ) {
      return res.status(400).json({
        message: "Invalid user ID or challenge ID.",
      });
    }

    const challenge = await Challenge.findById(challengeId);

    if (!challenge) {
      return res.status(404).json({
        message: "Challenge not found.",
      });
    }

    submission = new ChallengeSubmission({
      userId,
      challengeId,
      answer,
      status: "Submitted",
    });

    await submission.save();

    // Evaluate the answer using Gemini AI
    const evaluation = await evaluateAnswer(challenge, answer);

    submission.score = evaluation.score;
    submission.feedback = evaluation.feedback;
    submission.strengths = evaluation.strengths;
    submission.improvements = evaluation.improvements;
    submission.status = "Evaluated";

    await submission.save();

    return res.status(201).json({
      message: "Challenge evaluated successfully!",
      submission,
    });
  } catch (error) {
    console.error("Challenge evaluation error:", error.message);

    if (submission) {
      submission.status = "Evaluation Failed";
      submission.feedback =
        "Your answer was saved, but AI evaluation failed. Please try again later.";

      await submission.save().catch(console.error);

      return res.status(201).json({
        message: "Answer saved, but AI evaluation failed.",
        submission,
      });
    }

    return res.status(500).json({
      message: error.message,
    });
  }
});

// Get candidate submissions
router.get("/submissions/:userId", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.userId)) {
      return res.status(400).json({
        message: "Invalid user ID.",
      });
    }

    const submissions = await ChallengeSubmission.find({
      userId: req.params.userId,
    })
      .populate("challengeId")
      .sort({ createdAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Get all candidate challenge submissions
router.get("/admin/submissions", async (req, res) => {
  try {
    const submissions = await ChallengeSubmission.find()
      .populate("challengeId")
      .populate("userId")
      .sort({ createdAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Evaluate a candidate submission
router.patch("/admin/submissions/:submissionId/evaluate", async (req, res) => {
  try {
    const { score, feedback } = req.body;
    const { submissionId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(submissionId)) {
      return res.status(400).json({
        message: "Invalid submission ID.",
      });
    }

    if (
      score === undefined ||
      !Number.isFinite(Number(score)) ||
      Number(score) < 0 ||
      Number(score) > 100
    ) {
      return res.status(400).json({
        message: "Score must be between 0 and 100.",
      });
    }

    if (!feedback || !feedback.trim()) {
      return res.status(400).json({
        message: "Please provide feedback.",
      });
    }

    const submission = await ChallengeSubmission.findByIdAndUpdate(
      submissionId,
      {
        score: Number(score),
        feedback: feedback.trim(),
        status: "Evaluated",
      },
      { new: true, runValidators: true }
    )
      .populate("challengeId")
      .populate("userId");

    if (!submission) {
      return res.status(404).json({
        message: "Submission not found.",
      });
    }

    res.json({
      message: "Submission evaluated successfully!",
      submission,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
