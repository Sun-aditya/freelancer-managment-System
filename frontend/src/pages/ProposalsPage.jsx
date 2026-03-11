import { useEffect, useState } from "react";
import api from "../api/client";

export default function ProposalsPage() {
  const [proposals, setProposals] = useState([]);
  const [projects, setProjects] = useState([]);
  const [freelancers, setFreelancers] = useState([]);
  const [form, setForm] = useState({ projectId: "", freelancerId: "", bidAmount: "" });

  const load = async () => {
    const [proposalRes, projectRes, freelancerRes] = await Promise.all([
      api.get("/proposals"),
      api.get("/projects"),
      api.get("/freelancers"),
    ]);
    setProposals(proposalRes.data);
    setProjects(projectRes.data);
    setFreelancers(freelancerRes.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submitProposal = async (e) => {
    e.preventDefault();
    await api.post("/proposals", {
      projectId: Number(form.projectId),
      freelancerId: Number(form.freelancerId),
      bidAmount: Number(form.bidAmount),
    });
    setForm({ projectId: "", freelancerId: "", bidAmount: "" });
    load();
  };

  const updateStatus = async (proposalId, status) => {
    await api.patch(`/proposals/${proposalId}/status`, { status });
    load();
  };

  return (
    <div className="page two-col">
      <section className="panel">
        <h1>Proposals</h1>
        <table>
          <thead>
            <tr>
              <th>Project</th>
              <th>Freelancer</th>
              <th>Bid</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {proposals.map((proposal) => (
              <tr key={proposal.Proposal_ID}>
                <td>{proposal.Project_Title}</td>
                <td>{proposal.Freelancer_Name}</td>
                <td>Rs {Number(proposal.Bid_Amount).toLocaleString()}</td>
                <td>{proposal.Status}</td>
                <td className="actions">
                  <button onClick={() => updateStatus(proposal.Proposal_ID, "Accepted")}>Accept</button>
                  <button className="ghost" onClick={() => updateStatus(proposal.Proposal_ID, "Rejected")}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <form className="panel form" onSubmit={submitProposal}>
        <h2>Place Proposal</h2>
        <select value={form.projectId} onChange={(e) => setForm({ ...form, projectId: e.target.value })} required>
          <option value="">Select Project</option>
          {projects.map((project) => (
            <option key={project.Project_ID} value={project.Project_ID}>{project.Title}</option>
          ))}
        </select>
        <select value={form.freelancerId} onChange={(e) => setForm({ ...form, freelancerId: e.target.value })} required>
          <option value="">Select Freelancer</option>
          {freelancers.map((freelancer) => (
            <option key={freelancer.Freelancer_ID} value={freelancer.Freelancer_ID}>{freelancer.Name}</option>
          ))}
        </select>
        <input type="number" placeholder="Bid Amount" value={form.bidAmount} onChange={(e) => setForm({ ...form, bidAmount: e.target.value })} required />
        <button type="submit">Submit Proposal</button>
      </form>
    </div>
  );
}
