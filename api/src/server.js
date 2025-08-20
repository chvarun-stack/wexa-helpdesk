const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();   // 👈 this alone is enough

const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

const kbRoutes = require("./routes/kb");
app.use("/api/kb", kbRoutes);

const ticketRoutes = require("./routes/tickets");
app.use("/api/tickets", ticketRoutes);


// --- DB Connect ---
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ Mongo Error:", err));

// --- Routes ---
app.get("/", (req, res) => res.send("Helpdesk API Running..."));

// --- Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
