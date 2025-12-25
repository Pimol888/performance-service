require("dotenv").config();
const express = require("express");
const db = require("./db");

const app = express();
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Performance Service running" });
});

// Get all performance records
app.get("/performance", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM performance");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add performance record
app.post("/performance", async (req, res) => {
  const { employee_id, score, comment } = req.body;

  try {
    await db.query(
      "INSERT INTO performance (employee_id, score, comment) VALUES (?, ?, ?)",
      [employee_id, score, comment]
    );
    res.status(201).json({ message: "Performance record added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`Performance Service running on port ${PORT}`);
});
