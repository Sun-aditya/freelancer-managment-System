const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/stats", async (req, res, next) => {
  try {
    const [[projectStats]] = await pool.query(
      `SELECT
        COUNT(*) AS totalProjects,
        SUM(CASE WHEN Status = 'Open' THEN 1 ELSE 0 END) AS openProjects,
        SUM(CASE WHEN Status = 'In Progress' THEN 1 ELSE 0 END) AS inProgressProjects,
        SUM(CASE WHEN Status = 'Completed' THEN 1 ELSE 0 END) AS completedProjects
      FROM Project`
    );

    const [[freelancerStats]] = await pool.query("SELECT COUNT(*) AS totalFreelancers FROM Freelancer");
    const [[clientStats]] = await pool.query("SELECT COUNT(*) AS totalClients FROM Client");
    const [[paymentStats]] = await pool.query(
      "SELECT COALESCE(SUM(Amount),0) AS totalCompletedPayments FROM Payment WHERE Status='Completed'"
    );

    const [topFreelancers] = await pool.query(
      "SELECT * FROM FreelancerEarningsView ORDER BY Total_Earnings DESC LIMIT 5"
    );

    res.json({
      ...projectStats,
      ...freelancerStats,
      ...clientStats,
      ...paymentStats,
      topFreelancers,
    });
  } catch (error) {
    next(error);
  }
});

router.get("/active-projects", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM ActiveProjects ORDER BY Deadline ASC");
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
