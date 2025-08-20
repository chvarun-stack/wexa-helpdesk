const express = require("express");
const Ticket = require("../models/Ticket");
const Article = require("../models/Article");
const AgentSuggestion = require("../models/AgentSuggestion");
const AuditLog = require("../models/AuditLog");
const auth = require("../middleware/auth");
const { classify, draftReply } = require("../utils/agentStub");

const router = express.Router();

// CREATE ticket (User)
router.post("/", auth(), async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const ticket = new Ticket({
      title,
      description,
      category,
      createdBy: req.user.id
    });
    await ticket.save();

    // === Agent Stub ===
    const classification = classify(title + " " + description);
    ticket.category = classification.predictedCategory;

    // fetch KB matches
    const kbMatches = await Article.find({
      $or: [
        { title: new RegExp(ticket.category, "i") },
        { body: new RegExp(ticket.category, "i") }
      ],
      status: "published"
    }).limit(2);

    const suggestion = draftReply(ticket, kbMatches);

    const agentSuggestion = new AgentSuggestion({
      ticketId: ticket._id,
      predictedCategory: classification.predictedCategory,
      articleIds: kbMatches.map(a => a._id),
      draftReply: suggestion.draftReply,
      confidence: classification.confidence,
      autoClosed: classification.confidence >= 0.8
    });
    await agentSuggestion.save();

    if (agentSuggestion.autoClosed) {
      ticket.status = "resolved";
      await ticket.save();
      await AuditLog.create({
        ticketId: ticket._id,
        action: "AUTO_CLOSED",
        meta: { confidence: classification.confidence }
      });
    } else {
      ticket.status = "waiting_human";
      await ticket.save();
      await AuditLog.create({
        ticketId: ticket._id,
        action: "ASSIGNED_TO_HUMAN",
        meta: { confidence: classification.confidence }
      });
    }

    res.status(201).json({ ticket, agentSuggestion });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// LIST tickets
router.get("/", auth(), async (req, res) => {
  try {
    let tickets;
    if (req.user.role === "admin" || req.user.role === "agent") {
      tickets = await Ticket.find();
    } else {
      tickets = await Ticket.find({ createdBy: req.user.id });
    }
    res.json(tickets);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET ticket detail
router.get("/:id", auth(), async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Not found" });

    if (req.user.role === "user" && ticket.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.json(ticket);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET audit logs
router.get("/:id/audit", auth(), async (req, res) => {
  try {
    const logs = await AuditLog.find({ ticketId: req.params.id });
    res.json(logs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
