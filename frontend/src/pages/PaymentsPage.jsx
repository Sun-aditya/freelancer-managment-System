import { useEffect, useState } from "react";
import api from "../api/client";

export default function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ projectId: "", amount: "", status: "Pending" });

  const load = async () => {
    const [paymentRes, projectRes] = await Promise.all([api.get("/payments"), api.get("/projects")]);
    setPayments(paymentRes.data);
    setProjects(projectRes.data);
  };

  useEffect(() => {
    load();
  }, []);

  const createPayment = async (e) => {
    e.preventDefault();
    await api.post("/payments", {
      projectId: Number(form.projectId),
      amount: Number(form.amount),
      status: form.status,
    });
    setForm({ projectId: "", amount: "", status: "Pending" });
    load();
  };

  return (
    <div className="page two-col">
      <section className="panel">
        <h1>Payments</h1>
        <table>
          <thead>
            <tr>
              <th>Project</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.Payment_ID}>
                <td>{payment.Project_Title}</td>
                <td>Rs {Number(payment.Amount).toLocaleString()}</td>
                <td>{payment.Status}</td>
                <td>{new Date(payment.Payment_Date).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <form className="panel form" onSubmit={createPayment}>
        <h2>Record Payment</h2>
        <select value={form.projectId} onChange={(e) => setForm({ ...form, projectId: e.target.value })} required>
          <option value="">Select Project</option>
          {projects.map((project) => (
            <option key={project.Project_ID} value={project.Project_ID}>{project.Title}</option>
          ))}
        </select>
        <input type="number" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Failed">Failed</option>
        </select>
        <button type="submit">Save Payment</button>
      </form>
    </div>
  );
}
