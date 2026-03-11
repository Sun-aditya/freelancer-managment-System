import { useEffect, useState } from "react";
import api from "../api/client";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [freelancers, setFreelancers] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", budget: "", deadline: "", clientId: "" });
  const [assignForm, setAssignForm] = useState({ projectId: "", freelancerId: "" });

  const load = async () => {
    const [projectsRes, clientsRes, freelancersRes] = await Promise.all([
      api.get("/projects"),
      api.get("/clients"),
      api.get("/freelancers"),
    ]);
    setProjects(projectsRes.data);
    setClients(clientsRes.data);
    setFreelancers(freelancersRes.data);
  };

  useEffect(() => {
    load();
  }, []);

  const createProject = async (e) => {
    e.preventDefault();
    await api.post("/projects", {
      ...form,
      budget: Number(form.budget),
      clientId: Number(form.clientId),
    });
    setForm({ title: "", description: "", budget: "", deadline: "", clientId: "" });
    load();
  };

  const assignProject = async (e) => {
    e.preventDefault();
    await api.patch(`/projects/${assignForm.projectId}/assign`, {
      freelancerId: Number(assignForm.freelancerId),
    });
    setAssignForm({ projectId: "", freelancerId: "" });
    load();
  };

  return (
    <div className="page two-col">
      <section className="panel">
        <h1>Projects</h1>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Client</th>
              <th>Freelancer</th>
              <th>Budget</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.Project_ID}>
                <td>{project.Title}</td>
                <td>{project.Client_Name}</td>
                <td>{project.Freelancer_Name || "Unassigned"}</td>
                <td>Rs {Number(project.Budget).toLocaleString()}</td>
                <td>{project.Status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="stack">
        <form className="panel form" onSubmit={createProject}>
          <h2>Create Project</h2>
          <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input type="number" placeholder="Budget" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} required />
          <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
          <select value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })} required>
            <option value="">Select Client</option>
            {clients.map((client) => (
              <option key={client.Client_ID} value={client.Client_ID}>{client.Name}</option>
            ))}
          </select>
          <button type="submit">Create</button>
        </form>

        <form className="panel form" onSubmit={assignProject}>
          <h2>Assign Project</h2>
          <select value={assignForm.projectId} onChange={(e) => setAssignForm({ ...assignForm, projectId: e.target.value })} required>
            <option value="">Select Project</option>
            {projects.map((project) => (
              <option key={project.Project_ID} value={project.Project_ID}>{project.Title}</option>
            ))}
          </select>
          <select value={assignForm.freelancerId} onChange={(e) => setAssignForm({ ...assignForm, freelancerId: e.target.value })} required>
            <option value="">Select Freelancer</option>
            {freelancers.map((freelancer) => (
              <option key={freelancer.Freelancer_ID} value={freelancer.Freelancer_ID}>{freelancer.Name}</option>
            ))}
          </select>
          <button type="submit">Assign</button>
        </form>
      </section>
    </div>
  );
}
