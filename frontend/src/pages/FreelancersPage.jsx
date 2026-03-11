import { useEffect, useState } from "react";
import api from "../api/client";

export default function FreelancersPage() {
  const [freelancers, setFreelancers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", skills: "", rating: "" });

  const load = async () => {
    const { data } = await api.get("/freelancers");
    setFreelancers(data);
  };

  useEffect(() => {
    load();
  }, []);

  const createFreelancer = async (e) => {
    e.preventDefault();
    await api.post("/freelancers", {
      ...form,
      rating: form.rating ? Number(form.rating) : null,
    });
    setForm({ name: "", email: "", skills: "", rating: "" });
    load();
  };

  return (
    <div className="page two-col">
      <section className="panel">
        <h1>Freelancers</h1>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Skills</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {freelancers.map((f) => (
              <tr key={f.Freelancer_ID}>
                <td>{f.Name}</td>
                <td>{f.Email}</td>
                <td>{f.Skills}</td>
                <td>{f.Rating ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <form className="panel form" onSubmit={createFreelancer}>
        <h2>Add Freelancer</h2>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <textarea placeholder="Skills" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
        <input type="number" step="0.01" placeholder="Rating" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
        <button type="submit">Save Freelancer</button>
      </form>
    </div>
  );
}
