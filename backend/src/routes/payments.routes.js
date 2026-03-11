const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT pay.Payment_ID, pay.Project_ID, pay.Amount, pay.Payment_Date, pay.Status, p.Title AS Project_Title
       FROM Payment pay
       JOIN Project p ON p.Project_ID = pay.Project_ID
       ORDER BY pay.Payment_ID DESC`
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { projectId, amount, status } = req.body;
    if (!projectId || !amount || !status) {
      return res.status(400).json({ message: "projectId, amount and status are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO Payment (Project_ID, Amount, Status) VALUES (?, ?, ?)",
      [projectId, amount, status]
    );

    res.status(201).json({ Payment_ID: result.insertId });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
