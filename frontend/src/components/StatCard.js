import React from "react";

export default function StatCard({ title, value, note, icon: Icon, color = "blue" }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={23} />
      </div>
      <p>{title}</p>
      <h2>{value}</h2>
      {note && <span className="stat-change">{note}</span>}
    </div>
  );
}
