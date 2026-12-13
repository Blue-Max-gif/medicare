
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

import {
  Users,
  UserRound,
  CalendarDays,
  FileText,
  Search,
  Plus,
  X,
  Eye,
  Pencil,
  Trash2,
  Menu
} from "lucide-react";

import "../styles/dashboard.css";
import "../styles/patients.css";

function Patients() {
  const [patients, setPatients] = useState([
    {
      id: "PT001",
      name: "John Kamau",
      gender: "Male",
      age: 28,
      phone: "0712345678",
      email: "john@example.com",
      blood: "O+",
      condition: "Malaria",
      status: "Active"
    },
    {
      id: "PT002",
      name: "Mary Wanjiku",
      gender: "Female",
      age: 34,
      phone: "0723456789",
      email: "mary@example.com",
      blood: "A+",
      condition: "Flu",
      status: "Active"
    },
    {
      id: "PT003",
      name: "David Otieno",
      gender: "Male",
      age: 45,
      phone: "0734567890",
      email: "david@example.com",
      blood: "B+",
      condition: "Diabetes",
      status: "Pending"
    },
    {
      id: "PT004",
      name: "Grace Achieng",
      gender: "Female",
      age: 29,
      phone: "0745678901",
      email: "grace@example.com",
      blood: "AB+",
      condition: "Checkup",
      status: "Active"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [editingPatient, setEditingPatient] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    gender: "Male",
    age: "",
    phone: "",
    email: "",
    blood: "O+",
    condition: "",
    status: "Active"
  });

  const filteredPatients = patients.filter((patient) =>
    [
      patient.name,
      patient.id,
      patient.phone,
      patient.condition
    ].some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  const openForm = (patient = null) => {
    setEditingPatient(patient);

    if (patient) {
      setFormData({
        name: patient.name,
        gender: patient.gender,
        age: patient.age,
        phone: patient.phone,
        email: patient.email,
        blood: patient.blood,
        condition: patient.condition,
        status: patient.status
      });
    } else {
      setFormData({
        name: "",
        gender: "Male",
        age: "",
        phone: "",
        email: "",
        blood: "O+",
        condition: "",
        status: "Active"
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

    if (editingPatient) {
      setPatients((previous) =>
        previous.map((patient) =>
          patient.id === editingPatient.id
            ? {
                ...patient,
                ...formData,
                age: Number(formData.age)
              }
            : patient
        )
      );
    } else {
      const newPatient = {
        ...formData,
        age: Number(formData.age),
        id: `PT${String(Date.now()).slice(-6)}`
      };

      setPatients((previous) => [newPatient, ...previous]);
    }

    setShowForm(false);
    setEditingPatient(null);
  };

  const deletePatient = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this patient record?"
    );

    if (confirmed) {
      setPatients((previous) =>
        previous.filter((patient) => patient.id !== id)
      );

      if (selectedPatient?.id === id) {
        setSelectedPatient(null);
      }
    }
  };

  return (
    <div className="dashboard-container">

      {/* SHARED SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu">
              <Menu />
            </button>

            <div>
              <h2>Patient Management</h2>
              <p>Manage hospital patient records</p>
            </div>
          </div>

          <div className="topbar-right">
            <div className="admin-profile">
              <div className="avatar">AD</div>
              <div>
                <h4>Admin User</h4>
                <p>Administrator</p>
              </div>
            </div>
          </div>
        </header>

        <section className="dashboard-body">

          <div className="page-heading">
            <div>
              <h1>Patients</h1>
              <p>Register, view and manage patient information.</p>
            </div>

            <button
              className="add-patient-btn"
              onClick={() => openForm()}
            >
              <Plus size={18} />
              Add New Patient
            </button>
          </div>

          {/* STATISTICS */}
          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon blue">
                <Users />
              </div>
              <p>Total Patients</p>
              <h2>{patients.length}</h2>
              <span className="stat-change">
                Registered records
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <UserRound />
              </div>
              <p>Active Patients</p>
              <h2>
                {patients.filter(p => p.status === "Active").length}
              </h2>
              <span className="stat-change">
                Currently active
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">
                <CalendarDays />
              </div>
              <p>Pending Patients</p>
              <h2>
                {patients.filter(p => p.status === "Pending").length}
              </h2>
              <span className="stat-change">
                Awaiting attention
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">
                <FileText />
              </div>
              <p>Search Results</p>
              <h2>{filteredPatients.length}</h2>
              <span className="stat-change">
                Matching records
              </span>
            </div>

          </div>

          {/* PATIENT TABLE */}
          <div className="panel patient-directory">

            <div className="patient-toolbar">
              <div>
                <h3>Patient Directory</h3>
                <p>All registered patient records</p>
              </div>

              <div className="patient-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search patients..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Patient ID</th>
                    <th>Patient Name</th>
                    <th>Gender</th>
                    <th>Age</th>
                    <th>Phone</th>
                    <th>Condition</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredPatients.map((patient) => (
                    <tr key={patient.id}>
                      <td>{patient.id}</td>
                      <td className="patient-name">
                        {patient.name}
                      </td>
                      <td>{patient.gender}</td>
                      <td>{patient.age}</td>
                      <td>{patient.phone}</td>
                      <td>{patient.condition}</td>

                      <td>
                        <span className={`status ${patient.status.toLowerCase()}`}>
                          {patient.status}
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">

                          <button
                            title="View patient"
                            onClick={() => setSelectedPatient(patient)}
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            title="Edit patient"
                            onClick={() => openForm(patient)}
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            title="Delete patient"
                            className="delete-action"
                            onClick={() => deletePatient(patient.id)}
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredPatients.length === 0 && (
                    <tr>
                      <td colSpan="8" className="empty-state">
                        No matching patients found.
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>
            </div>

          </div>

        </section>
      </main>

      {/* ADD / EDIT PATIENT MODAL */}
      {showForm && (
        <div className="modal-overlay">
          <div className="patient-modal">

            <div className="modal-header">
              <div>
                <h2>
                  {editingPatient ? "Edit Patient" : "Register New Patient"}
                </h2>
                <p>Enter the patient's information below.</p>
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
                  <label>Full Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    min="0"
                    max="120"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Enter age"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                  />
                </div>

                <div className="form-group">
                  <label>Blood Group</label>
                  <select
                    name="blood"
                    value={formData.blood}
                    onChange={handleChange}
                  >
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                      blood => <option key={blood}>{blood}</option>
                    )}
                  </select>
                </div>

                <div className="form-group">
                  <label>Medical Condition</label>
                  <input
                    name="condition"
                    value={formData.condition}
                    onChange={handleChange}
                    placeholder="Enter condition"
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
                    <option>Active</option>
                    <option>Pending</option>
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
                  {editingPatient ? "Save Changes" : "Register Patient"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* PATIENT DETAILS MODAL */}
      {selectedPatient && (
        <div className="modal-overlay">
          <div className="patient-modal details-modal">

            <div className="modal-header">
              <div>
                <h2>Patient Details</h2>
                <p>Patient ID: {selectedPatient.id}</p>
              </div>

              <button
                className="close-modal"
                onClick={() => setSelectedPatient(null)}
              >
                <X />
              </button>
            </div>

            <div className="patient-details-grid">
              <p><strong>Full Name:</strong> {selectedPatient.name}</p>
              <p><strong>Gender:</strong> {selectedPatient.gender}</p>
              <p><strong>Age:</strong> {selectedPatient.age}</p>
              <p><strong>Phone:</strong> {selectedPatient.phone}</p>
              <p><strong>Email:</strong> {selectedPatient.email || "Not provided"}</p>
              <p><strong>Blood Group:</strong> {selectedPatient.blood}</p>
              <p><strong>Condition:</strong> {selectedPatient.condition}</p>
              <p><strong>Status:</strong> {selectedPatient.status}</p>
            </div>

            <button
              className="add-patient-btn"
              onClick={() => setSelectedPatient(null)}
            >
              Close Details
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Patients;
