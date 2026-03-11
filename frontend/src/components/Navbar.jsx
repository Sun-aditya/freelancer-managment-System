import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/projects", label: "Projects" },
  { to: "/proposals", label: "Proposals" },
  { to: "/payments", label: "Payments" },
  { to: "/freelancers", label: "Freelancers" },
  { to: "/clients", label: "Clients" },
];

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="brand">FreelanceFlow</div>
      <nav className="menu">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? "menu-link active" : "menu-link")}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
