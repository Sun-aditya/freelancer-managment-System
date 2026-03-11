const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.Project_ID, p.Title, p.Description, p.Budget, p.Deadline, p.Status,
              p.Client_ID, p.Freelancer_ID, c.Name AS Client_Name, f.Name AS Freelancer_Name
       FROM Project p
       LEFT JOIN Client c ON c.Client_ID = p.Client_ID
       LEFT JOIN Freelancer f ON f.Freelancer_ID = p.Freelancer_ID
       ORDER BY p.Project_ID DESC`
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, description, budget, deadline, clientId } = req.body;
    if (!title || !budget || !clientId) {
      return res.status(400).json({ message: "title, budget and clientId are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO Project (Title, Description, Budget, Deadline, Client_ID) VALUES (?, ?, ?, ?, ?)",
      [title, description || null, budget, deadline || null, clientId]
    );

    res.status(201).json({ Project_ID: result.insertId });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/assign", async (req, res, next) => {
  try {
    const projectId = Number(req.params.id);
    const { freelancerId } = req.body;

    if (!freelancerId) {
      return res.status(400).json({ message: "freelancerId is required" });
    }

    await pool.query("CALL AssignProject(?, ?)", [projectId, freelancerId]);
    res.json({ message: "Project assigned" });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/complete", async (req, res, next) => {
  try {
    const projectId = Number(req.params.id);
    const { amount, status } = req.body;
    if (!amount || !status) {
      return res.status(400).json({ message: "amount and status are required" });
    }

    await pool.query("CALL CompleteProjectAndRecordPayment(?, ?, ?)", [projectId, amount, status]);
    res.json({ message: "Completion/payment procedure executed" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
