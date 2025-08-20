const mongoose = require("mongoose");

const agentSuggestionSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", required: true },
  predictedCategory: { type: String },
  articleIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Article" }],
  draftReply: { type: String },
  confidence: { type: Number },
  autoClosed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("AgentSuggestion", agentSuggestionSchema);
