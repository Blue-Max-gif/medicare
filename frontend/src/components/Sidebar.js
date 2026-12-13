import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, UserRound, CalendarDays, Bed, FileText, Settings, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext.js";

const links = [
  ["/", "Dashboard", LayoutDashboard],
  ["/patients", "Patients", Users],
  ["/doctors", "Doctors", UserRound],
  ["/appointments", "Appointments", CalendarDays],
  ["/beds-wards", "Beds & Wards", Bed],
  ["/reports", "Reports", FileText]
];

const linkClass = ({ isActive }) => (isActive ? "nav-item active" : "nav-item");

export default function Sidebar({ open }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      logout();
      navigate("/login", { replace: true });
    }
  };

  return (
    <aside className={open ? "sidebar open" : "sidebar"}>
      <div className="sidebar-logo">
        <span>✚</span>
        <h2>MediCare</h2>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav>
        {links.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end={to === "/"} className={linkClass}>
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className={linkClass}>
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>
        <button type="button" className="nav-item logout" onClick={handleLogout}>
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
