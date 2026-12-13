import React from "react";
import { Users, UserRound, Clock, LogOut } from "lucide-react";
import RecordPage from "../components/RecordPage.js";
import StatCard from "../components/StatCard.js";
import { useAuth } from "../context/AuthContext.js";

const emptyForm = {
  name: "", gender: "Male", age: "", phone: "", email: "", blood: "O+", condition: "", status: "Active"
};

const fields = [
  { name: "name", label: "Full Name", required: true },
  { name: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"] },
  { name: "age", label: "Age", type: "number", min: 0, max: 120, required: true },
  { name: "phone", label: "Phone Number", type: "tel", required: true },
  { name: "email", label: "Email Address", type: "email" },
  { name: "blood", label: "Blood Group", type: "select", options: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] },
  { name: "condition", label: "Medical Condition", required: true },
  { name: "status", label: "Status", type: "select", options: ["Active", "Pending", "Discharged"] }
];

const columns = [
  { label: "Patient ID", render: p => p.patientId },
  { label: "Name", render: p => p.name },
  { label: "Gender", render: p => p.gender },
  { label: "Age", render: p => p.age },
  { label: "Phone", render: p => p.phone },
  { label: "Email", render: p => p.email },
  { label: "Blood", render: p => p.blood },
  { label: "Condition", render: p => p.condition },
  { label: "Status", render: p => p.status, badge: true }
];

const toForm = patient =>
  Object.fromEntries(Object.keys(emptyForm).map(key => [key, patient[key] ?? emptyForm[key]]));

export default function Patients() {
  const { isAdmin } = useAuth();
  const count = (list, status) => list.filter(p => p.status === status).length;

  return (
    <RecordPage
      title="Patients" subtitle="Register, view and manage patient information." noun="patient" path="/patients"
      columns={columns} fields={fields} emptyForm={emptyForm} toForm={toForm}
      filterKey={{ label: "Status", options: ["Active", "Pending", "Discharged"], value: p => p.status }}
      canDelete={isAdmin}
      stats={list => (
        <>
          <StatCard title="Total Patients" value={list.length} icon={Users} />
          <StatCard title="Active" value={count(list, "Active")} icon={UserRound} color="green" />
          <StatCard title="Pending" value={count(list, "Pending")} icon={Clock} color="orange" />
          <StatCard title="Discharged" value={count(list, "Discharged")} icon={LogOut} color="purple" />
        </>
      )}
    />
  );
}
