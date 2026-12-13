import React from "react";
import { Link } from "react-router-dom";
import { Users, UserRound, CalendarDays, Bed } from "lucide-react";
import Layout from "../components/Layout.js";
import StatCard from "../components/StatCard.js";
import { Badge } from "../components/RecordPage.js";
import { useAuth } from "../context/AuthContext.js";
import { useApi } from "../utils/useApi.js";
import { today } from "../utils/format.js";

export default function Dashboard() {
  const { user } = useAuth();
  const { data, error } = useApi(`/dashboard?date=${today()}`);

  return (
    <Layout title="Dashboard Overview" subtitle={`Welcome back, ${user.name}!`}>
      <div className="page-heading">
        <div>
          <h1>Hospital Overview</h1>
          <p>Live figures from your hospital records.</p>
        </div>
      </div>

      {error && <div className="alert" role="alert">{error}</div>}
      {!data && !error && <p>Loading...</p>}

      {data && (
        <>
          <div className="stats-grid">
            <StatCard title="Total Patients" value={data.patients.total} icon={Users}
              note={`${data.patients.Active || 0} active`} />
            <StatCard title="Total Doctors" value={data.doctors.total} icon={UserRound} color="green"
              note={`${data.doctors.Available || 0} available`} />
            <StatCard title="Appointments" value={data.appointments.total} icon={CalendarDays} color="purple"
              note={`${data.appointments.Scheduled || 0} scheduled`} />
            <StatCard title="Available Beds" value={data.beds.Available || 0} icon={Bed} color="orange"
              note={`${data.beds.Occupied || 0} of ${data.beds.total} occupied`} />
          </div>

          <div className="content-grid">
            <div className="panel">
              <div className="toolbar">
                <h3>Recent Patients</h3>
                <Link to="/patients">View All</Link>
              </div>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr><th>ID</th><th>Name</th><th>Age</th><th>Condition</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {data.recentPatients.map(patient => (
                      <tr key={patient._id}>
                        <td>{patient.patientId}</td>
                        <td>{patient.name}</td>
                        <td>{patient.age}</td>
                        <td>{patient.condition}</td>
                        <td><Badge value={patient.status} /></td>
                      </tr>
                    ))}
                    {data.recentPatients.length === 0 && (
                      <tr><td colSpan="5" className="empty-state">No patients yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="panel">
              <div className="toolbar"><h3>Today's Appointments</h3></div>
              {data.todaysAppointments.map(item => (
                <div className="appointment-item" key={item._id}>
                  <strong>{item.time}</strong>
                  <div>
                    <h4>{item.patient?.name}</h4>
                    <p>{item.doctor?.name}</p>
                  </div>
                </div>
              ))}
              {data.todaysAppointments.length === 0 && <p className="empty-state">Nothing scheduled today.</p>}
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}
