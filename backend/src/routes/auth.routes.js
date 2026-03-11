const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.post("/login", async (req, res, next) => {
  try {
    const { email, role } = req.body;
    if (!email || !role) {
      return res.status(400).json({ message: "email and role are required" });
    }

    const table = role === "client" ? "Client" : role === "freelancer" ? "Freelancer" : null;
    if (!table) {
      return res.status(400).json({ message: "role must be client or freelancer" });
    }

    const [rows] = await pool.query(`SELECT * FROM ${table} WHERE Email = ? LIMIT 1`, [email]);
    if (!rows.length) {
      return res.status(404).json({ message: "Account not found" });
    }

    res.json({ role, user: rows[0] });
  } catch (error) {
    next(error);
  }
});

router.post("/register", async (req, res, next) => {
  try {
    const { role, name, email, contact, skills } = req.body;
    if (!role || !name || !email) {
      return res.status(400).json({ message: "role, name and email are required" });
    }

    if (role === "client") {
      const [result] = await pool.query(
        "INSERT INTO Client (Name, Email, Contact) VALUES (?, ?, ?)",
        [name, email, contact || null]
      );
      return res.status(201).json({ id: result.insertId, role });
    }

    if (role === "freelancer") {
      const [result] = await pool.query(
        "INSERT INTO Freelancer (Name, Email, Skills) VALUES (?, ?, ?)",
        [name, email, skills || null]
      );
      return res.status(201).json({ id: result.insertId, role });
    }

    return res.status(400).json({ message: "role must be client or freelancer" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
