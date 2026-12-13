import React from "react";
import { UserRound, CheckCircle, Clock } from "lucide-react";
import RecordPage from "../components/RecordPage.js";
import StatCard from "../components/StatCard.js";
import { useAuth } from "../context/AuthContext.js";

const statuses = ["Available", "On Leave", "Unavailable"];

const emptyForm = {
  name: "", gender: "", specialization: "", department: "",
  phone: "", email: "", consultationFee: "", status: "Available"
};

const fields = [
  { name: "name", label: "Full Name", required: true },
  { name: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"], placeholder: "Select gender", required: true },
  { name: "specialization", label: "Specialization", required: true, placeholder: "e.g. Cardiologist" },
  { name: "department", label: "Department", required: true, placeholder: "e.g. Cardiology" },
  { name: "phone", label: "Phone Number", type: "tel", required: true },
  { name: "email", label: "Email Address", type: "email", required: true },
  { name: "consultationFee", label: "Consultation Fee (KSh)", type: "number", min: 0, required: true },
  { name: "status", label: "Availability", type: "select", options: statuses }
];

const columns = [
  { label: "Doctor ID", render: d => d.doctorId },
  { label: "Doctor", render: d => d.name },
  { label: "Gender", render: d => d.gender },
  { label: "Specialization", render: d => d.specialization },
  { label: "Department", render: d => d.department },
  { label: "Phone", render: d => d.phone },
  { label: "Email", render: d => d.email },
  { label: "Fee (KSh)", render: d => Number(d.consultationFee).toLocaleString("en-KE") },
  { label: "Status", render: d => d.status, badge: true }
];

const toForm = doctor =>
  Object.fromEntries(Object.keys(emptyForm).map(key => [key, doctor[key] ?? emptyForm[key]]));

export default function Doctors() {
  const { isAdmin } = useAuth();
  const count = (list, status) => list.filter(d => d.status === status).length;

  return (
    <RecordPage
      title="Doctors" subtitle="Manage hospital doctors and their information." noun="doctor" path="/doctors"
      columns={columns} fields={fields} emptyForm={emptyForm} toForm={toForm}
      filterKey={{ label: "Status", options: statuses, value: d => d.status }}
      canCreate={isAdmin} canEdit={isAdmin} canDelete={isAdmin}
      stats={list => (
        <>
          <StatCard title="Total Doctors" value={list.length} icon={UserRound} />
          <StatCard title="Available" value={count(list, "Available")} icon={CheckCircle} color="green" />
          <StatCard title="On Leave" value={count(list, "On Leave")} icon={Clock} color="orange" />
        </>
      )}
    />
  );
}
