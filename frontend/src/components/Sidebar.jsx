
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserRound,
  CalendarDays,
  Bed,
  FileText,
  Settings,
  LogOut
} from "lucide-react";

function Sidebar() {
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    isActive ? "nav-item active" : "nav-item";

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to log out?"
    );

    if (confirmLogout) {
      localStorage.removeItem("medicareToken");
      localStorage.removeItem("medicareUser");

      navigate("/login", { replace: true });
    }
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <span>✚</span>
        <h2>MediCare</h2>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav>
        <NavLink to="/" end className={linkClass}>
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/patients" className={linkClass}>
          <Users size={19} />
          <span>Patients</span>
        </NavLink>

        <NavLink to="/doctors" className={linkClass}>
          <UserRound size={19} />
          <span>Doctors</span>
        </NavLink>

        <NavLink to="/appointments" className={linkClass}>
          <CalendarDays size={19} />
          <span>Appointments</span>
        </NavLink>

        <NavLink to="/beds-wards" className={linkClass}>
          <Bed size={19} />
          <span>Beds & Wards</span>
        </NavLink>

        <NavLink to="/reports" className={linkClass}>
          <FileText size={19} />
          <span>Reports</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">

        <NavLink to="/settings" className={linkClass}>
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <button
          type="button"
          className="nav-item logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
