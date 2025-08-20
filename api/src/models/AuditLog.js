const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", required: true },
  actor: { type: String, enum: ["system", "agent", "user"], default: "system" },
  action: { type: String, required: true },
  meta: { type: Object },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("AuditLog", auditLogSchema);
