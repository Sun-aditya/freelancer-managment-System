const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT pr.Proposal_ID, pr.Project_ID, pr.Freelancer_ID, pr.Bid_Amount, pr.Submitted_Date, pr.Status,
              p.Title AS Project_Title, f.Name AS Freelancer_Name
       FROM Proposal pr
       JOIN Project p ON p.Project_ID = pr.Project_ID
       JOIN Freelancer f ON f.Freelancer_ID = pr.Freelancer_ID
       ORDER BY pr.Proposal_ID DESC`
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { projectId, freelancerId, bidAmount } = req.body;
    if (!projectId || !freelancerId || !bidAmount) {
      return res.status(400).json({ message: "projectId, freelancerId and bidAmount are required" });
    }

    await pool.query("CALL PlaceProposal(?, ?, ?)", [projectId, freelancerId, bidAmount]);
    res.status(201).json({ message: "Proposal placed" });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/status", async (req, res, next) => {
  try {
    const proposalId = Number(req.params.id);
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ message: "status is required" });
    }

    await pool.query("UPDATE Proposal SET Status = ? WHERE Proposal_ID = ?", [status, proposalId]);
    res.json({ message: "Proposal status updated" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
