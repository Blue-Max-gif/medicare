import React, { useState } from "react";
import { Users, CalendarDays, UserRound, Bed, Download } from "lucide-react";
import Layout from "../components/Layout.js";
import StatCard from "../components/StatCard.js";
import { api } from "../api.js";
import { useApi } from "../utils/useApi.js";
import { downloadCsv } from "../utils/csv.js";
import { today } from "../utils/format.js";

const patientColumns = ["ID", "Name", "Gender", "Age", "Phone", "Blood", "Condition", "Status", "Registered"];
const patientRow = p => [p.patientId, p.name, p.gender, p.age, p.phone, p.blood, p.condition, p.status, p.createdAt.slice(0, 10)];

const reports = [
  {
    name: "Patient Registration Report", description: "All registered patients.",
    path: "/patients", headers: patientColumns, rows: list => list.map(patientRow)
  },
  {
    name: "Patient Discharge Report", description: "Patients marked as discharged.",
    path: "/patients", headers: patientColumns,
    rows: list => list.filter(p => p.status === "Discharged").map(patientRow)
  },
  {
    name: "Appointment Report", description: "Scheduled, completed and cancelled appointments.",
    path: "/appointments", headers: ["ID", "Patient", "Doctor", "Date", "Time", "Reason", "Status"],
    rows: list => list.map(a => [a.appointmentId, a.patient?.name, a.doctor?.name, a.date, a.time, a.reason, a.status])
  },
  {
    name: "Doctors Report", description: "Doctors, departments and availability.",
    path: "/doctors", headers: ["ID", "Name", "Specialization", "Department", "Phone", "Email", "Fee", "Status"],
    rows: list => list.map(d => [d.doctorId, d.name, d.specialization, d.department, d.phone, d.email, d.consultationFee, d.status])
  },
  {
    name: "Beds and Wards Report", description: "Every bed and who occupies it.",
    path: "/beds", headers: ["Bed", "Ward", "Type", "Patient", "Status"],
    rows: list => list.map(b => [b.bedNumber, b.ward, b.type, b.patient?.name, b.status])
  }
];

export default function Reports() {
  const { data, error } = useApi(`/dashboard?date=${today()}`);
  const [downloadError, setDownloadError] = useState("");

  const download = async report => {
    setDownloadError("");
    try {
      const list = await api(report.path);
      const filename = `${report.name.replace(/\s+/g, "_")}_${today()}.csv`;
      downloadCsv(filename, report.headers, report.rows(list));
    } catch (err) {
      setDownloadError(err.message);
    }
  };

  const occupancy = data?.beds.total ? Math.round(((data.beds.Occupied || 0) / data.beds.total) * 100) : 0;

  return (
    <Layout title="Reports" subtitle="Monitor hospital performance and generate reports.">
      {(error || downloadError) && <div className="alert" role="alert">{downloadError || error}</div>}

      {data && (
        <div className="stats-grid">
          <StatCard title="Total Patients" value={data.patients.total} icon={Users} />
          <StatCard title="Appointments" value={data.appointments.total} icon={CalendarDays} color="green"
            note={`${data.appointments.Completed || 0} completed, ${data.appointments.Cancelled || 0} cancelled`} />
          <StatCard title="Doctors" value={data.doctors.total} icon={UserRound} color="purple" />
          <StatCard title="Bed Occupancy" value={`${occupancy}%`} icon={Bed} color="orange" />
        </div>
      )}

      <div className="panel">
        <div className="toolbar"><h3>Available Reports</h3></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Report</th><th>Contents</th><th>Action</th></tr></thead>
            <tbody>
              {reports.map(report => (
                <tr key={report.name}>
                  <td><strong>{report.name}</strong></td>
                  <td>{report.description}</td>
                  <td>
                    <button type="button" className="cancel-btn" onClick={() => download(report)}>
                      <Download size={16} /> CSV
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
