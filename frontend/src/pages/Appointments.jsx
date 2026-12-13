
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

import {
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  X
} from "lucide-react";

import "../styles/dashboard.css";
import "../styles/appointments.css";

function Appointments() {
  const [appointments, setAppointments] = useState([
    {
      id: "APT001",
      patient: "John Kamau",
      doctor: "Dr. James Mwangi",
      date: "2026-12-12",
      time: "09:00",
      reason: "General Checkup",
      status: "Scheduled"
    },
    {
      id: "APT002",
      patient: "Mary Wanjiku",
      doctor: "Dr. Sarah Wanjiru",
      date: "2026-12-12",
      time: "10:30",
      reason: "Dental Consultation",
      status: "Completed"
    },
    {
      id: "APT003",
      patient: "David Otieno",
      doctor: "Dr. James Mwangi",
      date: "2026-12-13",
      time: "11:00",
      reason: "Diabetes Review",
      status: "Scheduled"
    },
    {
      id: "APT004",
      patient: "Grace Achieng",
      doctor: "Dr. Sarah Wanjiru",
      date: "2026-12-14",
      time: "14:00",
      reason: "Routine Checkup",
      status: "Cancelled"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [editingAppointment, setEditingAppointment] = useState(null);

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
    reason: "",
    status: "Scheduled"
  });

  const filteredAppointments = appointments.filter((appointment) =>
    [
      appointment.id,
      appointment.patient,
      appointment.doctor,
      appointment.reason
    ].some((value) =>
      value.toLowerCase().includes(search.toLowerCase())
    )
  );

  const openForm = (appointment = null) => {
    setEditingAppointment(appointment);

    if (appointment) {
      setFormData({
        patient: appointment.patient,
        doctor: appointment.doctor,
        date: appointment.date,
        time: appointment.time,
        reason: appointment.reason,
        status: appointment.status
      });
    } else {
      setFormData({
        patient: "",
        doctor: "",
        date: "",
        time: "",
        reason: "",
        status: "Scheduled"
      });
    }

    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingAppointment) {
      setAppointments((previous) =>
        previous.map((appointment) =>
          appointment.id === editingAppointment.id
            ? { ...appointment, ...formData }
            : appointment
        )
      );
    } else {
      const newAppointment = {
        ...formData,
        id: `APT${String(Date.now()).slice(-6)}`
      };

      setAppointments((previous) => [
        newAppointment,
        ...previous
      ]);
    }

    setShowForm(false);
    setEditingAppointment(null);
  };

  const deleteAppointment = (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      setAppointments((previous) =>
        previous.filter((appointment) => appointment.id !== id)
      );
    }
  };

  return (
    <div className="dashboard-container">

      {/* SHARED SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h2>Appointment Management</h2>
            <p>Manage hospital appointments</p>
          </div>
        </header>

        <section className="dashboard-body">

          <div className="page-heading">
            <div>
              <h1>Appointments</h1>
              <p>Schedule and manage patient appointments.</p>
            </div>

            <button
              className="add-patient-btn"
              onClick={() => openForm()}
            >
              <Plus size={18} />
              New Appointment
            </button>
          </div>

          {/* STATISTICS */}
          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon blue">
                <CalendarDays />
              </div>
              <p>Total Appointments</p>
              <h2>{appointments.length}</h2>
              <span>All appointments</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <CheckCircle />
              </div>
              <p>Completed</p>
              <h2>
                {appointments.filter(a => a.status === "Completed").length}
              </h2>
              <span>Finished appointments</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">
                <Clock />
              </div>
              <p>Scheduled</p>
              <h2>
                {appointments.filter(a => a.status === "Scheduled").length}
              </h2>
              <span>Upcoming appointments</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">
                <XCircle />
              </div>
              <p>Cancelled</p>
              <h2>
                {appointments.filter(a => a.status === "Cancelled").length}
              </h2>
              <span>Cancelled appointments</span>
            </div>

          </div>

          {/* APPOINTMENT TABLE */}
          <div className="panel patient-directory">

            <div className="patient-toolbar">
              <div>
                <h3>Appointment Directory</h3>
                <p>All registered appointments</p>
              </div>

              <div className="patient-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search appointments..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Appointment ID</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Reason</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td>{appointment.id}</td>
                      <td>{appointment.patient}</td>
                      <td>{appointment.doctor}</td>
                      <td>{appointment.date}</td>
                      <td>{appointment.time}</td>
                      <td>{appointment.reason}</td>

                      <td>
                        <span className={`status ${appointment.status.toLowerCase()}`}>
                          {appointment.status}
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">

                          <button
                            title="View appointment"
                            onClick={() => setSelectedAppointment(appointment)}
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            title="Edit appointment"
                            onClick={() => openForm(appointment)}
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            title="Delete appointment"
                            className="delete-action"
                            onClick={() => deleteAppointment(appointment.id)}
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredAppointments.length === 0 && (
                    <tr>
                      <td colSpan="8" className="empty-state">
                        No appointments found.
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>
            </div>

          </div>

        </section>
      </main>

      {/* ADD / EDIT MODAL */}
      {showForm && (
        <div className="modal-overlay">
          <div className="patient-modal">

            <div className="modal-header">
              <div>
                <h2>
                  {editingAppointment ? "Edit Appointment" : "New Appointment"}
                </h2>
                <p>Enter appointment information.</p>
              </div>

              <button
                className="close-modal"
                onClick={() => setShowForm(false)}
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="modal-form-grid">

                <div className="form-group">
                  <label>Patient Name</label>
                  <input
                    name="patient"
                    value={formData.patient}
                    onChange={handleChange}
                    placeholder="Enter patient name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Doctor Name</label>
                  <input
                    name="doctor"
                    value={formData.doctor}
                    onChange={handleChange}
                    placeholder="Enter doctor name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Appointment Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Appointment Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Reason</label>
                  <input
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    placeholder="Reason for appointment"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option>Scheduled</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </div>

              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="add-patient-btn">
                  {editingAppointment ? "Save Changes" : "Create Appointment"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* APPOINTMENT DETAILS MODAL */}
      {selectedAppointment && (
        <div className="modal-overlay">
          <div className="patient-modal details-modal">

            <div className="modal-header">
              <div>
                <h2>Appointment Details</h2>
                <p>Appointment ID: {selectedAppointment.id}</p>
              </div>

              <button
                className="close-modal"
                onClick={() => setSelectedAppointment(null)}
              >
                <X />
              </button>
            </div>

            <div className="patient-details-grid">
              <p><strong>Patient:</strong> {selectedAppointment.patient}</p>
              <p><strong>Doctor:</strong> {selectedAppointment.doctor}</p>
              <p><strong>Date:</strong> {selectedAppointment.date}</p>
              <p><strong>Time:</strong> {selectedAppointment.time}</p>
              <p><strong>Reason:</strong> {selectedAppointment.reason}</p>
              <p><strong>Status:</strong> {selectedAppointment.status}</p>
            </div>

            <button
              className="add-patient-btn"
              onClick={() => setSelectedAppointment(null)}
            >
              Close Details
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Appointments;
