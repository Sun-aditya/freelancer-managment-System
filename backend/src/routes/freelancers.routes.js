const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      "SELECT Freelancer_ID, Name, Email, Skills, Rating, Created_At FROM Freelancer ORDER BY Freelancer_ID DESC"
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, email, skills, rating } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "name and email are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO Freelancer (Name, Email, Skills, Rating) VALUES (?, ?, ?, ?)",
      [name, email, skills || null, rating || null]
    );

    res.status(201).json({ Freelancer_ID: result.insertId });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
