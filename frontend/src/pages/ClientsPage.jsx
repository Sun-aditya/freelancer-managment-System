import { useEffect, useState } from "react";
import api from "../api/client";

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", contact: "" });

  const load = async () => {
    const { data } = await api.get("/clients");
    setClients(data);
  };

  useEffect(() => {
    load();
  }, []);

  const createClient = async (e) => {
    e.preventDefault();
    await api.post("/clients", form);
    setForm({ name: "", email: "", contact: "" });
    load();
  };

  return (
    <div className="page two-col">
      <section className="panel">
        <h1>Clients</h1>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.Client_ID}>
                <td>{c.Name}</td>
                <td>{c.Email}</td>
                <td>{c.Contact || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <form className="panel form" onSubmit={createClient}>
        <h2>Add Client</h2>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input placeholder="Contact" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
        <button type="submit">Save Client</button>
      </form>
    </div>
  );
}
