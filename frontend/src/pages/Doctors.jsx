
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

import {
  UserRound,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Bell,
  Menu,
  X
} from "lucide-react";

import "../styles/dashboard.css";
import "../styles/doctors.css";

const createEmptyForm = () => ({
  doctorId: "",
  name: "",
  gender: "",
  specialization: "",
  department: "",
  phone: "",
  email: "",
  consultationFee: "",
  status: "Available"
});

function Doctors() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [viewDoctor, setViewDoctor] = useState(null);
  const [editingDoctor, setEditingDoctor] = useState(null);

  const [doctors, setDoctors] = useState([
    {
      id: 1,
      doctorId: "DOC001",
      name: "Dr. John Kamau",
      gender: "Male",
      specialization: "Cardiologist",
      department: "Cardiology",
      phone: "0712345678",
      email: "johnkamau@gmail.com",
      consultationFee: 2500,
      status: "Available"
    },
    {
      id: 2,
      doctorId: "DOC002",
      name: "Dr. Mary Wanjiku",
      gender: "Female",
      specialization: "Pediatrician",
      department: "Pediatrics",
      phone: "0723456789",
      email: "marywanjiku@gmail.com",
      consultationFee: 2000,
      status: "Available"
    },
    {
      id: 3,
      doctorId: "DOC003",
      name: "Dr. Peter Otieno",
      gender: "Male",
      specialization: "Neurologist",
      department: "Neurology",
      phone: "0734567890",
      email: "peterotieno@gmail.com",
      consultationFee: 3000,
      status: "On Leave"
    },
    {
      id: 4,
      doctorId: "DOC004",
      name: "Dr. Grace Achieng",
      gender: "Female",
      specialization: "Dermatologist",
      department: "Dermatology",
      phone: "0745678901",
      email: "grace@gmail.com",
      consultationFee: 2200,
      status: "Available"
    }
  ]);

  const [formData, setFormData] = useState(createEmptyForm());

  const filteredDoctors = doctors.filter((doctor) =>
    [
      doctor.doctorId,
      doctor.name,
      doctor.gender,
      doctor.specialization,
      doctor.department,
      doctor.phone,
      doctor.email,
      doctor.status
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const availableCount = doctors.filter(
    (doctor) => doctor.status === "Available"
  ).length;

  const leaveCount = doctors.filter(
    (doctor) => doctor.status === "On Leave"
  ).length;

  const openAddModal = () => {
    setEditingDoctor(null);

    setFormData({
      ...createEmptyForm(),
      doctorId: `DOC-${Date.now().toString().slice(-6)}`
    });

    setShowModal(true);
  };

  const openEditModal = (doctor) => {
    setEditingDoctor(doctor);

    setFormData({
      doctorId: doctor.doctorId || "",
      name: doctor.name || "",
      gender: doctor.gender || "",
      specialization: doctor.specialization || "",
      department: doctor.department || "",
      phone: doctor.phone || "",
      email: doctor.email || "",
      consultationFee: doctor.consultationFee ?? "",
      status: doctor.status || "Available"
    });

    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const doctorInformation = {
      ...formData,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      consultationFee: Number(formData.consultationFee)
    };

    if (editingDoctor) {
      setDoctors((currentDoctors) =>
        currentDoctors.map((doctor) =>
          doctor.id === editingDoctor.id
            ? { ...doctor, ...doctorInformation }
            : doctor
        )
      );
    } else {
      setDoctors((currentDoctors) => [
        ...currentDoctors,
        {
          id: Date.now(),
          ...doctorInformation
        }
      ]);
    }

    setShowModal(false);
    setEditingDoctor(null);
    setFormData(createEmptyForm());
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this doctor?"
    );

    if (confirmed) {
      setDoctors((currentDoctors) =>
        currentDoctors.filter((doctor) => doctor.id !== id)
      );

      if (viewDoctor?.id === id) {
        setViewDoctor(null);
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingDoctor(null);
  };

  return (
    <div className="dashboard-container">

      {/* SHARED SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <div className="topbar-left">
            <Menu size={24} />
            <h3>Doctors Management</h3>
          </div>

          <div className="topbar-right">
            <Bell size={21} />

            <div className="profile">
              <UserRound size={20} />
              <span>Admin</span>
            </div>
          </div>
        </header>

        <section className="page-content">

          {/* PAGE HEADING */}
          <div className="page-heading">
            <div>
              <h1>Doctors</h1>
              <p>Manage hospital doctors and their information.</p>
            </div>

            <button
              type="button"
              className="add-doctor-btn"
              onClick={openAddModal}
            >
              <Plus size={18} />
              Add Doctor
            </button>
          </div>

          {/* STATISTICS */}
          <div className="stats-grid">

            <div className="stat-card">
              <h4>Total Doctors</h4>
              <h2>{doctors.length}</h2>
            </div>

            <div className="stat-card">
              <h4>Available Doctors</h4>
              <h2>{availableCount}</h2>
            </div>

            <div className="stat-card">
              <h4>Doctors on Leave</h4>
              <h2>{leaveCount}</h2>
            </div>

          </div>

          {/* DOCTOR DIRECTORY */}
          <div className="doctor-directory">

            <div className="doctor-toolbar">
              <div>
                <h3>All Doctors</h3>
                <p>View and manage registered doctors.</p>
              </div>

              <div className="doctor-search">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search doctors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* DOCTORS TABLE */}
            <div className="table-section">
              <div className="table-responsive">

                <table>
                  <thead>
                    <tr>
                      <th>Doctor ID</th>
                      <th>Doctor</th>
                      <th>Specialization</th>
                      <th>Department</th>
                      <th>Phone</th>
                      <th>Email</th>
                      <th>Fee (KSh)</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredDoctors.length > 0 ? (
                      filteredDoctors.map((doctor) => (
                        <tr key={doctor.id}>

                          <td>{doctor.doctorId}</td>

                          <td className="doctor-name">
                            {doctor.name}
                          </td>

                          <td>{doctor.specialization}</td>

                          <td>{doctor.department}</td>

                          <td>{doctor.phone}</td>

                          <td>{doctor.email}</td>

                          <td>
                            {Number(doctor.consultationFee || 0).toLocaleString("en-KE")}
                          </td>

                          <td>
                            <span
                              className={`doctor-status ${
                                doctor.status === "Available"
                                  ? "available"
                                  : doctor.status === "On Leave"
                                  ? "leave"
                                  : "unavailable"
                              }`}
                            >
                              {doctor.status}
                            </span>
                          </td>

                          <td>
                            <div className="action-buttons">

                              <button
                                type="button"
                                title="View"
                                onClick={() => setViewDoctor(doctor)}
                              >
                                <Eye size={17} />
                              </button>

                              <button
                                type="button"
                                title="Edit"
                                onClick={() => openEditModal(doctor)}
                              >
                                <Edit size={17} />
                              </button>

                              <button
                                type="button"
                                title="Delete"
                                onClick={() => handleDelete(doctor.id)}
                              >
                                <Trash2 size={17} />
                              </button>

                            </div>
                          </td>

                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="9" style={{ textAlign: "center" }}>
                          No doctors found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

              </div>
            </div>

          </div>
        </section>
      </main>

      {/* ADD / EDIT DOCTOR MODAL */}
      {showModal && (
        <div
          className="modal-overlay"
          onClick={closeModal}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-header">
              <h2>
                {editingDoctor ? "Edit Doctor" : "Add New Doctor"}
              </h2>

              <button
                type="button"
                className="close-modal"
                onClick={closeModal}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Doctor ID</label>
              <input
                type="text"
                value={formData.doctorId}
                readOnly
              />

              <label>Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter doctor's full name"
              />

              <label>Gender</label>
              <select
                required
                value={formData.gender}
                onChange={(e) =>
                  setFormData({ ...formData, gender: e.target.value })
                }
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

              <label>Specialization</label>
              <input
                type="text"
                required
                value={formData.specialization}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    specialization: e.target.value
                  })
                }
                placeholder="e.g. Cardiologist"
              />

              <label>Department</label>
              <input
                type="text"
                required
                value={formData.department}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    department: e.target.value
                  })
                }
                placeholder="e.g. Cardiology"
              />

              <label>Phone Number</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="Enter phone number"
              />

              <label>Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Enter email address"
              />

              <label>Consultation Fee (KSh)</label>
              <input
                type="number"
                min="0"
                required
                value={formData.consultationFee}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    consultationFee: e.target.value
                  })
                }
                placeholder="Enter consultation fee"
              />

              <label>Availability Status</label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="Available">Available</option>
                <option value="On Leave">On Leave</option>
                <option value="Unavailable">Unavailable</option>
              </select>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="add-doctor-btn"
                >
                  {editingDoctor ? "Save Changes" : "Add Doctor"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* VIEW DOCTOR MODAL */}
      {viewDoctor && (
        <div
          className="modal-overlay"
          onClick={() => setViewDoctor(null)}
        >
          <div
            className="modal-content doctor-view-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-header">
              <h2>Doctor Details</h2>

              <button
                type="button"
                className="close-modal"
                onClick={() => setViewDoctor(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="doctor-profile">

              <div className="doctor-avatar">
                <UserRound size={35} />
              </div>

              <h3>{viewDoctor.name}</h3>
              <p>{viewDoctor.specialization}</p>

              <span
                className={`doctor-status ${
                  viewDoctor.status === "Available"
                    ? "available"
                    : viewDoctor.status === "On Leave"
                    ? "leave"
                    : "unavailable"
                }`}
              >
                {viewDoctor.status}
              </span>

            </div>

            <div className="doctor-details-list">

              <div>
                <span>Doctor ID</span>
                <strong>{viewDoctor.doctorId}</strong>
              </div>

              <div>
                <span>Full Name</span>
                <strong>{viewDoctor.name}</strong>
              </div>

              <div>
                <span>Gender</span>
                <strong>{viewDoctor.gender || "Not provided"}</strong>
              </div>

              <div>
                <span>Specialization</span>
                <strong>{viewDoctor.specialization}</strong>
              </div>

              <div>
                <span>Department</span>
                <strong>{viewDoctor.department || "Not provided"}</strong>
              </div>

              <div>
                <span>Phone Number</span>
                <strong>{viewDoctor.phone}</strong>
              </div>

              <div>
                <span>Email Address</span>
                <strong>{viewDoctor.email}</strong>
              </div>

              <div>
                <span>Consultation Fee</span>
                <strong>
                  KSh {Number(viewDoctor.consultationFee || 0).toLocaleString("en-KE")}
                </strong>
              </div>

              <div>
                <span>Availability</span>
                <strong>{viewDoctor.status}</strong>
              </div>

            </div>

            <div className="modal-actions">

              <button
                type="button"
                className="cancel-btn"
                onClick={() => setViewDoctor(null)}
              >
                Close
              </button>

              <button
                type="button"
                className="add-doctor-btn"
                onClick={() => {
                  const selectedDoctor = viewDoctor;
                  setViewDoctor(null);
                  openEditModal(selectedDoctor);
                }}
              >
                <Edit size={16} />
                Edit Doctor
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Doctors;
