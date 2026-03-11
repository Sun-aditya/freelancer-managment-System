const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT r.Review_ID, r.Project_ID, r.Reviewer_ID, r.Rating, r.Comments, r.Review_Date, p.Title AS Project_Title
       FROM Review r
       JOIN Project p ON p.Project_ID = r.Project_ID
       ORDER BY r.Review_ID DESC`
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { projectId, reviewerId, rating, comments } = req.body;
    if (!projectId || !reviewerId || !rating) {
      return res.status(400).json({ message: "projectId, reviewerId and rating are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO Review (Project_ID, Reviewer_ID, Rating, Comments) VALUES (?, ?, ?, ?)",
      [projectId, reviewerId, rating, comments || null]
    );

    res.status(201).json({ Review_ID: result.insertId });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
