import { useEffect, useState } from "react";
import api from "../api/client";

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/dashboard/stats");
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      }
    };
    load();
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <Stat title="Total Projects" value={stats.totalProjects} />
        <Stat title="Open Projects" value={stats.openProjects} />
        <Stat title="In Progress" value={stats.inProgressProjects} />
        <Stat title="Completed" value={stats.completedProjects} />
        <Stat title="Freelancers" value={stats.totalFreelancers} />
        <Stat title="Clients" value={stats.totalClients} />
        <Stat title="Completed Payments" value={`Rs ${Number(stats.totalCompletedPayments || 0).toLocaleString()}`} />
      </div>

      <section className="panel">
        <h2>Top Freelancers by Earnings</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Projects</th>
              <th>Total Earnings</th>
              <th>Avg Rating</th>
            </tr>
          </thead>
          <tbody>
            {stats.topFreelancers?.map((f) => (
              <tr key={f.Freelancer_ID}>
                <td>{f.Freelancer_Name}</td>
                <td>{f.Projects_Assigned}</td>
                <td>Rs {Number(f.Total_Earnings || 0).toLocaleString()}</td>
                <td>{f.Average_Rating ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <article className="stat-card">
      <p>{title}</p>
      <h3>{value ?? 0}</h3>
    </article>
  );
}
