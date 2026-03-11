import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import ProjectsPage from "./pages/ProjectsPage";
import ProposalsPage from "./pages/ProposalsPage";
import PaymentsPage from "./pages/PaymentsPage";
import FreelancersPage from "./pages/FreelancersPage";
import ClientsPage from "./pages/ClientsPage";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="content">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/proposals" element={<ProposalsPage />} />
          <Route path="/payments" element={<PaymentsPage />} />
          <Route path="/freelancers" element={<FreelancersPage />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
