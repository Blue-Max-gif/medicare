import React from "react";
import { CalendarDays, CheckCircle, Clock, XCircle } from "lucide-react";
import RecordPage from "../components/RecordPage.js";
import StatCard from "../components/StatCard.js";
import { useAuth } from "../context/AuthContext.js";
import { useApi } from "../utils/useApi.js";
import { formatDate } from "../utils/format.js";

const statuses = ["Scheduled", "Completed", "Cancelled"];
const emptyForm = { patient: "", doctor: "", date: "", time: "", reason: "", status: "Scheduled" };

export default function Appointments() {
  const { isAdmin, user } = useAuth();
  const patients = useApi("/patients").data || [];
  const doctors = useApi("/doctors").data || [];

  const fields = [
    {
      name: "patient", label: "Patient", type: "select", required: true, placeholder: "Select patient",
      options: () => patients.map(p => ({ value: p._id, label: `${p.name} (${p.patientId})` }))
    },
    {
      name: "doctor", label: "Doctor", type: "select", required: true, placeholder: "Select doctor",
      options: () => doctors.map(d => ({
        value: d._id,
        label: d.status === "Available" ? d.name : `${d.name} (${d.status})`
      }))
    },
    { name: "date", label: "Date", type: "date", required: true },
    { name: "time", label: "Time", type: "time", required: true },
    { name: "reason", label: "Reason", required: true },
    { name: "status", label: "Status", type: "select", options: statuses }
  ];

  const columns = [
    { label: "ID", render: a => a.appointmentId },
    { label: "Patient", render: a => a.patient?.name },
    { label: "Doctor", render: a => a.doctor?.name },
    { label: "Date", render: a => formatDate(a.date, user.preferences.dateFormat) },
    { label: "Time", render: a => a.time },
    { label: "Reason", render: a => a.reason },
    { label: "Status", render: a => a.status, badge: true }
  ];

  const toForm = a => ({
    patient: a.patient?._id || "",
    doctor: a.doctor?._id || "",
    date: a.date, time: a.time, reason: a.reason, status: a.status
  });

  const count = (list, status) => list.filter(a => a.status === status).length;

  return (
    <RecordPage
      title="Appointments" subtitle="Schedule and manage patient appointments." noun="appointment" path="/appointments"
      columns={columns} fields={fields} emptyForm={emptyForm} toForm={toForm}
      filterKey={{ label: "Status", options: statuses, value: a => a.status }}
      canDelete={isAdmin}
      stats={list => (
        <>
          <StatCard title="Total" value={list.length} icon={CalendarDays} />
          <StatCard title="Completed" value={count(list, "Completed")} icon={CheckCircle} color="green" />
          <StatCard title="Scheduled" value={count(list, "Scheduled")} icon={Clock} color="orange" />
          <StatCard title="Cancelled" value={count(list, "Cancelled")} icon={XCircle} color="purple" />
        </>
      )}
    />
  );
}
