const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      "SELECT Client_ID, Name, Email, Contact, Created_At FROM Client ORDER BY Client_ID DESC"
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, email, contact } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "name and email are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO Client (Name, Email, Contact) VALUES (?, ?, ?)",
      [name, email, contact || null]
    );

    res.status(201).json({ Client_ID: result.insertId });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
