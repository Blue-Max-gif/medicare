import React from "react";
import { BedDouble, Users, CheckCircle, Wrench } from "lucide-react";
import RecordPage from "../components/RecordPage.js";
import StatCard from "../components/StatCard.js";
import { useAuth } from "../context/AuthContext.js";
import { useApi } from "../utils/useApi.js";

const statuses = ["Available", "Occupied", "Maintenance"];
const wards = ["General Ward", "ICU", "Private Ward", "Maternity Ward", "Paediatric Ward", "Surgical Ward"];
const emptyForm = { bedNumber: "", ward: "", type: "Standard", status: "Available", patient: "" };

const columns = [
  { label: "Bed Number", render: b => b.bedNumber },
  { label: "Ward", render: b => b.ward },
  { label: "Type", render: b => b.type },
  { label: "Patient", render: b => b.patient?.name || "Not assigned" },
  { label: "Status", render: b => b.status, badge: true }
];

export default function BedsWards() {
  const { isAdmin } = useAuth();
  const patients = useApi("/patients").data || [];

  const fields = [
    { name: "bedNumber", label: "Bed Number", required: true, placeholder: "e.g. B-004" },
    { name: "ward", label: "Ward", type: "select", options: wards, placeholder: "Select ward", required: true },
    { name: "type", label: "Bed Type", type: "select", options: ["Standard", "ICU", "Private", "Maternity", "Paediatric"] },
    {
      name: "status", label: "Status", type: "select", options: statuses,
      // Clearing the patient keeps the form consistent.
      also: value => (value !== "Occupied" ? { patient: "" } : {})
    },
    {
      name: "patient", label: "Patient", type: "select", placeholder: "No patient",
      disabled: form => form.status !== "Occupied",
      options: () => patients
        .filter(p => p.status !== "Discharged")
        .map(p => ({ value: p._id, label: `${p.name} (${p.patientId})` }))
    }
  ];

  const count = (list, status) => list.filter(b => b.status === status).length;

  return (
    <RecordPage
      title="Beds & Wards" subtitle="Manage hospital beds, wards and occupancy." noun="bed" path="/beds"
      columns={columns} fields={fields} emptyForm={emptyForm}
      toForm={b => ({ bedNumber: b.bedNumber, ward: b.ward, type: b.type, status: b.status, patient: b.patient?._id || "" })}
      toBody={form => ({ ...form, patient: form.patient || null })}
      filterKey={{ label: "Status", options: statuses, value: b => b.status }}
      canCreate={isAdmin} canDelete={isAdmin}
      stats={list => (
        <>
          <StatCard title="Total Beds" value={list.length} icon={BedDouble} />
          <StatCard title="Occupied" value={count(list, "Occupied")} icon={Users} color="purple" />
          <StatCard title="Available" value={count(list, "Available")} icon={CheckCircle} color="green" />
          <StatCard title="Maintenance" value={count(list, "Maintenance")} icon={Wrench} color="orange" />
        </>
      )}
      extra={list => (
        <div className="panel">
          <div className="toolbar"><h3>Ward Overview</h3></div>
          <div className="ward-grid">
            {[...new Set(list.map(b => b.ward))].map(ward => {
              const inWard = list.filter(b => b.ward === ward);
              const occupied = count(inWard, "Occupied");
              return (
                <div className="ward-card" key={ward}>
                  <h4>{ward}</h4>
                  <p>{occupied} occupied out of {inWard.length} beds</p>
                  <div className="ward-progress">
                    <div style={{ width: `${(occupied / inWard.length) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    />
  );
}
