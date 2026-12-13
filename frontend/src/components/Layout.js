import React, { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar.js";
import { useAuth } from "../context/AuthContext.js";

export default function Layout({ title, subtitle, children }) {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const initials = user.name.split(/\s+/).map(word => word[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="dashboard-container">
      <Sidebar open={menuOpen} />
      {menuOpen && <div className="sidebar-backdrop" onClick={() => setMenuOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button type="button" className="mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu />
            </button>
            <div>
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>
          </div>

          <div className="admin-profile">
            <div className="avatar">{initials}</div>
            <div>
              <h4>{user.name}</h4>
              <p>{user.role === "admin" ? "Administrator" : "Staff"}</p>
            </div>
          </div>
        </header>

        <section className="dashboard-body">{children}</section>
      </main>
    </div>
  );
}
