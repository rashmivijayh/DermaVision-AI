const { processUserMessage } = require("../services/assistantService");

/**
 * Handle incoming chat assistant message
 * POST /api/chat/message
 */
const handleChatMessage = async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        success: false,
        error: "Message must be a non-empty string"
      });
    }

    const response = processUserMessage(message, history || []);

    return res.status(200).json({
      success: true,
      reply: response.reply,
      suggestions: response.suggestions || [],
      actions: response.actions || []
    });
  } catch (error) {
    console.error("Chat assistant error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to process chat message",
      details: error.message
    });
  }
};

/**
 * Get quick starter prompts and capabilities
 * GET /api/chat/info
 */
const getChatInfo = async (req, res) => {
  return res.status(200).json({
    success: true,
    assistantName: "DermaVision AI Assistant",
    version: "2.0 (Offline & Free)",
    starterPrompts: [
      "What are the symptoms of Cellulitis?",
      "Is Ringworm contagious?",
      "How to use QuickCheck to scan a rash?",
      "I have itchy peeling skin between my toes",
      "How do I book a dermatologist appointment?"
    ]
  });
};

module.exports = {
  handleChatMessage,
  getChatInfo
};
