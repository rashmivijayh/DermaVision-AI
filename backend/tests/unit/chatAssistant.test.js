const assert = require("assert");
const { processUserMessage, DISEASES } = require("../../services/assistantService");

describe("AI Assistant Service (Free & Local)", () => {
  it("should provide greeting and starter options for empty or casual greetings", () => {
    const res = processUserMessage("Hello");
    assert.ok(res.reply.includes("DermaVision AI Assistant"));
    assert.ok(res.suggestions.length > 0);
    assert.ok(res.actions.length > 0);
  });

  it("should answer Cellulitis inquiries with symptoms, causes, and navigation action", () => {
    const res = processUserMessage("What are the symptoms of Cellulitis?");
    assert.ok(res.reply.includes("Cellulitis"));
    assert.ok(res.reply.includes("Bacterial Skin Infection"));
    const hasCellulitisAction = res.actions.some(
      (a) => a.path === "/disease/cellulitis" || a.path === "/QuickCheck"
    );
    assert.ok(hasCellulitisAction);
  });

  it("should answer Impetigo contagiousness questions accurately", () => {
    const res = processUserMessage("Is impetigo contagious?");
    assert.ok(res.reply.toLowerCase().includes("contagious"));
    assert.ok(res.suggestions.some((s) => s.includes("Impetigo")));
  });

  it("should answer Ringworm questions and clarify it is fungal", () => {
    const res = processUserMessage("How do I treat ringworm?");
    assert.ok(res.reply.includes("Ringworm"));
    assert.ok(res.reply.toLowerCase().includes("antifungal"));
  });

  it("should detect emergency red flag symptoms and include urgent warning", () => {
    const res = processUserMessage("I have a red streak spreading fast and a high fever");
    assert.ok(res.reply.includes("⚠️ **Important Medical Alert**"));
    assert.ok(res.reply.toLowerCase().includes("emergency"));
  });

  it("should guide users to QuickCheck when asking about scanning an image", () => {
    const res = processUserMessage("How do I upload a photo to scan my rash?");
    assert.ok(res.actions.some((a) => a.path === "/QuickCheck"));
  });

  it("should guide users to Appointment Booking when asking to book a doctor", () => {
    const res = processUserMessage("I want to book an appointment with a clinic");
    assert.ok(res.actions.some((a) => a.path === "/AppointmentPage"));
  });
});
