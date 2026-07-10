const axios = require("axios");
const {
  conceptExplainPrompt,
  questionAnswerPrompt,
} = require("../utils/prompts");

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

// Fast free model
const MODEL = "google/gemma-3-27b-it:free";

// Helper function
async function askAI(prompt) {
  const response = await axios.post(
    OPENROUTER_URL,
    {
      model: MODEL,

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      response_format: {
        type: "json_object",
      },
    },
    {
      timeout: 60000,

      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://prep-pilot-ai-kohl.vercel.app",
        "X-Title": "PrepPilot AI",
      },
    }
  );

  return response.data.choices[0].message.content;
}

// ===============================
// Generate Interview Questions
// ===============================
const generateInterviewQuestions = async (req, res) => {
  try {
    const {
      role,
      experience,
      topicsToFocus,
      numberOfQuestions,
    } = req.body;

    if (
      !role ||
      experience === undefined ||
      !topicsToFocus ||
      !numberOfQuestions
    ) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    console.time("Question Generation");

    const prompt = questionAnswerPrompt(
      role,
      experience,
      topicsToFocus,
      numberOfQuestions
    );

    const rawText = await askAI(prompt);

    console.timeEnd("Question Generation");

    let cleaned = rawText.trim();

    cleaned = cleaned
      .replace(/^```json/i, "")
      .replace(/^```/, "")
      .replace(/```$/, "")
      .trim();

    const data = JSON.parse(cleaned);

    return res.status(200).json(data);
  } catch (error) {
    console.error("QUESTION ERROR");

    if (error.response) {
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }

    return res.status(500).json({
      message: "Failed to generate questions",
      error:
        error.response?.data?.error?.message ||
        error.message ||
        "Unknown Error",
    });
  }
};

// ===============================
// Generate Explanation
// ===============================
const generateConceptExplanation = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        message: "Question is required",
      });
    }

    console.time("Concept Explanation");

    const prompt = conceptExplainPrompt(question);

    const rawText = await askAI(prompt);

    console.timeEnd("Concept Explanation");

    let cleaned = rawText.trim();

    cleaned = cleaned
      .replace(/^```json/i, "")
      .replace(/^```/, "")
      .replace(/```$/, "")
      .trim();

    const data = JSON.parse(cleaned);

    return res.status(200).json(data);
  } catch (error) {
    console.error("EXPLANATION ERROR");

    if (error.response) {
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }

    return res.status(500).json({
      message: "Failed to generate explanation",
      error:
        error.response?.data?.error?.message ||
        error.message ||
        "Unknown Error",
    });
  }
};

module.exports = {
  generateInterviewQuestions,
  generateConceptExplanation,
};