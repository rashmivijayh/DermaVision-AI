const express = require("express");
const router = express.Router();
const { handleChatMessage, getChatInfo } = require("../controllers/chatController");

// Public endpoints for the floating chat assistant
router.post("/message", handleChatMessage);
router.get("/info", getChatInfo);

module.exports = router;
