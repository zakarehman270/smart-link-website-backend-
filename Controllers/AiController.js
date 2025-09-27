
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash-8b" 
});

const AiController = {
  generateDescription: async (req, res) => {
    try {
      const { title, category } = req.body;

      if (!title || !category) {
        return res.status(400).json({
          success: false,
          error: "Title and category are required"
        });
      }

      const prompt = `Write a product description for: ${title} in ${category} category. Make it engaging and informative in 2-3 sentences.`;

      const result = await model.generateContent(prompt);

      const description = result.response.text();

      res.json({
        success: true,
        description: description.trim()
      });

    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({
        success: false,
        error: "Failed to generate description",
        details: error.message
      });
    }
  }
};

module.exports = AiController;