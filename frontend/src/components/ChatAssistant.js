import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTimes,
  FaPaperPlane,
  FaRobot,
  FaRedo,
  FaComments,
  FaArrowRight
} from "react-icons/fa";
import { sendChatMessage } from "../api";
import "./ChatAssistant.css";

const INITIAL_MESSAGE = {
  sender: "assistant",
  text: "Hello! 👋 I am your **DermaVision AI Assistant** (100% Free & Private).\n\nI can answer questions about skin conditions (**Cellulitis, Impetigo, Ringworm, Athlete's Foot, Acne**), guide you on using our **QuickCheck** scanner, and help you book appointments with local dermatologists.\n\nHow can I help you today?",
  suggestions: [
    "What is Cellulitis?",
    "How does QuickCheck work?",
    "Is Ringworm contagious?",
    "Book a dermatologist"
  ],
  actions: [
    { label: "Open QuickCheck", path: "/QuickCheck" },
    { label: "Book Appointment", path: "/AppointmentPage" }
  ]
};

// Client-side fallback if backend server is unreachable
function getOfflineFallbackReply(query) {
  const lower = query.toLowerCase();

  if (lower.includes("cellulitis")) {
    return {
      text: "### Cellulitis Overview\n\nCellulitis is a bacterial skin infection affecting deeper skin tissues. Common signs include red, swollen, warm, and tender skin. **If you have high fever, chills, or spreading red streaks, seek urgent emergency medical attention.**",
      suggestions: ["How to treat Cellulitis?", "Is Cellulitis contagious?", "Open QuickCheck"],
      actions: [
        { label: "Cellulitis Guide", path: "/disease/cellulitis" },
        { label: "Go to QuickCheck", path: "/QuickCheck" }
      ]
    };
  }

  if (lower.includes("impetigo")) {
    return {
      text: "### Impetigo Overview\n\nImpetigo is a highly contagious bacterial infection causing honey-colored crusted sores or blisters around the mouth, nose, and hands. It is treated with topical or oral antibiotics. Avoid sharing towels or scratching.",
      suggestions: ["Is Impetigo contagious?", "How to treat Impetigo?", "Scan with QuickCheck"],
      actions: [
        { label: "Impetigo Guide", path: "/disease/impetigo" },
        { label: "Go to QuickCheck", path: "/QuickCheck" }
      ]
    };
  }

  if (lower.includes("ringworm")) {
    return {
      text: "### Ringworm (Tinea Corporis)\n\nRingworm is a fungal infection (not caused by a worm!) characterized by a circular, itchy rash with raised, red scaly borders. It is treated with topical antifungal creams like Clotrimazole or Terbinafine.",
      suggestions: ["Is Ringworm contagious?", "How to treat Ringworm?", "Open QuickCheck"],
      actions: [
        { label: "Ringworm Guide", path: "/disease/ringworm" },
        { label: "Go to QuickCheck", path: "/QuickCheck" }
      ]
    };
  }

  if (lower.includes("athlete")) {
    return {
      text: "### Athlete's Foot (Tinea Pedis)\n\nAthlete's Foot is a fungal infection causing itching, burning, and cracked/peeling skin between the toes. Keep feet clean and dry, use antifungal sprays or creams, and wear sandals in shared showers.",
      suggestions: ["How to treat Athlete's Foot?", "Scan with QuickCheck", "Book a Clinic"],
      actions: [
        { label: "Athlete's Foot Guide", path: "/disease/athletes-foot" },
        { label: "Go to QuickCheck", path: "/QuickCheck" }
      ]
    };
  }

  if (lower.includes("book") || lower.includes("doctor") || lower.includes("appointment") || lower.includes("clinic")) {
    return {
      text: "You can find local dermatology clinics and book specialist appointments directly through our Appointment Booking section.",
      suggestions: ["Find clinics in Bengaluru", "Check my skin first", "Disease guides"],
      actions: [
        { label: "Book Appointment", path: "/AppointmentPage" }
      ]
    };
  }

  if (lower.includes("quickcheck") || lower.includes("scan") || lower.includes("photo") || lower.includes("upload")) {
    return {
      text: "Our **QuickCheck** AI scanner lets you upload an image of your skin condition for instant preliminary detection using deep-learning models.",
      suggestions: ["Open QuickCheck scanner", "Tell me about Cellulitis", "Book appointment"],
      actions: [
        { label: "Open QuickCheck", path: "/QuickCheck" }
      ]
    };
  }

  return {
    text: "I'm your DermaVision AI assistant. You can ask about symptoms, treatments, or prevention for **Cellulitis, Impetigo, Ringworm, Athlete's Foot, and Acne**, or get help with QuickCheck image scanning and booking appointments.",
    suggestions: [
      "What is Cellulitis?",
      "Signs of Ringworm",
      "Scan image in QuickCheck",
      "Book an appointment"
    ],
    actions: [
      { label: "Open QuickCheck", path: "/QuickCheck" },
      { label: "Awareness Hub", path: "/awareness" }
    ]
  };
}

/**
 * Parses markdown-like text safely into React elements
 */
function FormattedMessage({ text }) {
  if (!text) return null;

  const lines = text.split("\n");

  return (
    <div className="chat-formatted-content">
      {lines.map((line, index) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div key={index} className="chat-spacer" />;
        }

        // Emergency Alert Box
        if (trimmed.startsWith("> ⚠️") || trimmed.startsWith(">")) {
          const alertText = trimmed.replace(/^>\s*/, "");
          return (
            <div key={index} className="chat-alert-box">
              {parseInlineStyles(alertText)}
            </div>
          );
        }

        // Headings
        if (trimmed.startsWith("### ")) {
          return (
            <h4 key={index} className="chat-h4">
              {trimmed.replace(/^###\s*/, "")}
            </h4>
          );
        }

        // Bullet lists
        if (trimmed.startsWith("• ") || trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          const itemText = trimmed.replace(/^[•\-*]\s*/, "");
          return (
            <div key={index} className="chat-bullet-item">
              <span className="chat-bullet-dot">•</span>
              <span>{parseInlineStyles(itemText)}</span>
            </div>
          );
        }

        // Regular line
        return (
          <p key={index} className="chat-paragraph">
            {parseInlineStyles(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

function parseInlineStyles(text) {
  // Simple token parser for **bold** and *italic*
  const parts = [];
  let remaining = text;
  let keyIndex = 0;

  while (remaining.length > 0) {
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
    const italicMatch = remaining.match(/\*(.+?)\*/);

    if (boldMatch && (!italicMatch || boldMatch.index < italicMatch.index)) {
      if (boldMatch.index > 0) {
        parts.push(remaining.substring(0, boldMatch.index));
      }
      parts.push(
        <strong key={`b-${keyIndex++}`}>{boldMatch[1]}</strong>
      );
      remaining = remaining.substring(boldMatch.index + boldMatch[0].length);
    } else if (italicMatch) {
      if (italicMatch.index > 0) {
        parts.push(remaining.substring(0, italicMatch.index));
      }
      parts.push(
        <em key={`i-${keyIndex++}`}>{italicMatch[1]}</em>
      );
      remaining = remaining.substring(italicMatch.index + italicMatch[0].length);
    } else {
      parts.push(remaining);
      break;
    }
  }

  return parts;
}

function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [hasUnread, setHasUnread] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages, isLoading]);

  const handleSendMessage = async (textToSend) => {
    const text = (textToSend || message).trim();
    if (!text || isLoading) return;

    // Append user message
    const userMessage = { sender: "user", text, timestamp: new Date() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setMessage("");
    setIsLoading(true);

    // Format chat history for context
    const historyPayload = updatedMessages.map((m) => ({
      role: m.sender === "user" ? "user" : "assistant",
      content: m.text
    }));

    try {
      const response = await sendChatMessage(text, historyPayload);

      if (response && response.reply) {
        setMessages((prev) => [
          ...prev,
          {
            sender: "assistant",
            text: response.reply,
            suggestions: response.suggestions || [],
            actions: response.actions || [],
            timestamp: new Date()
          }
        ]);
      } else {
        throw new Error("Invalid reply format");
      }
    } catch (error) {
      console.warn("Backend chat request failed, switching to local offline engine:", error);
      // Seamless offline fallback
      const fallback = getOfflineFallbackReply(text);
      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: fallback.text,
          suggestions: fallback.suggestions || [],
          actions: fallback.actions || [],
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(message);
  };

  const handleQuickPromptClick = (promptText) => {
    handleSendMessage(promptText);
  };

  const handleActionClick = (path) => {
    if (path) {
      navigate(path);
      // Optional: keep chat window open or close on small screens
      if (window.innerWidth < 640) {
        setIsOpen(false);
      }
    }
  };

  const handleResetChat = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  // Get active suggestions from the most recent assistant message
  const lastAssistantMessage = [...messages].reverse().find((m) => m.sender === "assistant");
  const currentSuggestions = lastAssistantMessage?.suggestions || [];

  return (
    <div className="chat-assistant">
      {isOpen && (
        <section className="chat-window" aria-label="DermaVision AI Chat Assistant">
          {/* Header */}
          <header className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar-badge">
                <FaRobot />
              </div>
              <div>
                <h3>DermaVision AI</h3>
                <span className="chat-status-pill">
                  <span className="chat-online-dot"></span>
                  100% Free • Always Online
                </span>
              </div>
            </div>

            <div className="chat-header-actions">
              <button
                type="button"
                className="chat-header-btn"
                onClick={handleResetChat}
                title="Restart conversation"
                aria-label="Restart conversation"
              >
                <FaRedo />
              </button>

              <button
                type="button"
                className="chat-header-btn chat-close"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
              >
                <FaTimes />
              </button>
            </div>
          </header>

          {/* Messages Area */}
          <div className="chat-messages" aria-live="polite">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`chat-message-wrapper ${item.sender}`}
              >
                {item.sender === "assistant" && (
                  <div className="chat-msg-avatar">
                    <FaRobot />
                  </div>
                )}

                <div className={`chat-message ${item.sender}`}>
                  <FormattedMessage text={item.text} />

                  {/* Action buttons (e.g., Go to QuickCheck, Book Appointment) */}
                  {item.actions && item.actions.length > 0 && (
                    <div className="chat-actions-container">
                      {item.actions.map((act, aIdx) => (
                        <button
                          key={aIdx}
                          type="button"
                          className="chat-action-btn"
                          onClick={() => handleActionClick(act.path)}
                        >
                          <span>{act.label}</span>
                          <FaArrowRight className="chat-action-icon" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="chat-message-wrapper assistant">
                <div className="chat-msg-avatar">
                  <FaRobot />
                </div>
                <div className="chat-message assistant chat-typing-bubble">
                  <span className="chat-typing-dot"></span>
                  <span className="chat-typing-dot"></span>
                  <span className="chat-typing-dot"></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Prompt Chips */}
          {currentSuggestions.length > 0 && !isLoading && (
            <div className="chat-suggestions-bar">
              <div className="chat-suggestions-scroll">
                {currentSuggestions.map((suggestion, sIdx) => (
                  <button
                    key={sIdx}
                    type="button"
                    className="chat-suggestion-chip"
                    onClick={() => handleQuickPromptClick(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message Input Bar */}
          <form className="chat-input-area" onSubmit={handleFormSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about symptoms, diseases, or booking..."
              aria-label="Type your message"
              disabled={isLoading}
            />

            <button
              type="submit"
              aria-label="Send message"
              disabled={!message.trim() || isLoading}
              className={!message.trim() || isLoading ? "disabled" : ""}
            >
              <FaPaperPlane />
            </button>
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        className={`chat-toggle ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        title="Chat with DermaVision AI Assistant"
      >
        {isOpen ? <FaTimes /> : <FaComments />}
        {!isOpen && hasUnread && <span className="chat-unread-dot" />}
      </button>
    </div>
  );
}

export default ChatAssistant;
