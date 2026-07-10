const { GoogleGenAI } = require("@google/genai");
const {
  conceptExplainPrompt,
  questionAnswerPrompt,
} = require("../utils/prompts");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// -----------------------------
// Generate Interview Questions
// -----------------------------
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

    const prompt = questionAnswerPrompt(
      role,
      experience,
      topicsToFocus,
      numberOfQuestions
    );

    console.time("Question Generation");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    console.timeEnd("Question Generation");

    const rawText = response.text;

    const data = JSON.parse(rawText);

    return res.status(200).json(data);
  } catch (error) {
    console.error("QUESTION ERROR");
    console.error(error);

    return res.status(500).json({
      message: "Failed to generate questions",
      error: error.message,
    });
  }
};

// -----------------------------
// Generate Concept Explanation
// -----------------------------
const generateConceptExplanation = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        message: "Question is required",
      });
    }

    const prompt = conceptExplainPrompt(question);

    console.time("Concept Explanation");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    console.timeEnd("Concept Explanation");

    const rawText = response.text;

console.log("========== GEMINI RESPONSE ==========");
console.log(rawText);
console.log("=====================================");

const data = JSON.parse(rawText);

    return res.status(200).json(data);
  } catch (error) {
    console.error("EXPLANATION ERROR");
    console.error(error);

    return res.status(500).json({
      message: "Failed to generate explanation",
      error: error.message,
    });
  }
};

module.exports = {
  generateInterviewQuestions,
  generateConceptExplanation,
};