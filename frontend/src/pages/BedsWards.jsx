
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  X,
  BedDouble,
  CheckCircle,
  Users,
  Wrench
} from "lucide-react";

import "../styles/dashboard.css";
import "../styles/bedsWards.css";

function BedsWards() {
  const [beds, setBeds] = useState([
    { id: 1, bedNumber: "B-001", ward: "General Ward", type: "Standard", patient: "John Kamau", status: "Occupied" },
    { id: 2, bedNumber: "B-002", ward: "General Ward", type: "Standard", patient: "", status: "Available" },
    { id: 3, bedNumber: "B-003", ward: "General Ward", type: "Standard", patient: "Mary Wanjiku", status: "Occupied" },
    { id: 4, bedNumber: "ICU-001", ward: "ICU", type: "ICU", patient: "Peter Otieno", status: "Occupied" },
    { id: 5, bedNumber: "ICU-002", ward: "ICU", type: "ICU", patient: "", status: "Available" },
    { id: 6, bedNumber: "P-001", ward: "Private Ward", type: "Private", patient: "", status: "Maintenance" },
    { id: 7, bedNumber: "P-002", ward: "Private Ward", type: "Private", patient: "Grace Achieng", status: "Occupied" },
    { id: 8, bedNumber: "M-001", ward: "Maternity Ward", type: "Maternity", patient: "", status: "Available" }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedBed, setSelectedBed] = useState(null);
  const [editingBed, setEditingBed] = useState(null);

  const emptyForm = {
    bedNumber: "",
    ward: "",
    type: "Standard",
    patient: "",
    status: "Available"
  };

  const [formData, setFormData] = useState(emptyForm);

  const totalBeds = beds.length;
  const occupiedBeds = beds.filter(bed => bed.status === "Occupied").length;
  const availableBeds = beds.filter(bed => bed.status === "Available").length;
  const maintenanceBeds = beds.filter(bed => bed.status === "Maintenance").length;

  const filteredBeds = beds.filter(bed => {
    const matchesSearch =
      bed.bedNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bed.ward.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bed.patient.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || bed.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const openAddModal = () => {
    setEditingBed(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (bed) => {
    setEditingBed(bed);
    setFormData({
      bedNumber: bed.bedNumber,
      ward: bed.ward,
      type: bed.type,
      patient: bed.patient,
      status: bed.status
    });
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(previous => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingBed) {
      setBeds(previous =>
        previous.map(bed =>
          bed.id === editingBed.id
            ? { ...bed, ...formData }
            : bed
        )
      );
    } else {
      const newBed = {
        id: Date.now(),
        ...formData
      };
      setBeds(previous => [...previous, newBed]);
    }

    setShowModal(false);
    setFormData(emptyForm);
    setEditingBed(null);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this bed?"
    );

    if (confirmDelete) {
      setBeds(previous => previous.filter(bed => bed.id !== id));
    }
  };

  const openDetails = (bed) => {
    setSelectedBed(bed);
    setShowDetails(true);
  };

  return (
    <div className="dashboard-container beds-page">

      {/* SHARED SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h2>Beds & Wards</h2>
            <p>Hospital bed and ward management</p>
          </div>
        </header>

        <section className="dashboard-body">

          {/* PAGE HEADING */}
          <div className="page-heading">
            <div>
              <h1>Beds & Wards</h1>
              <p>Manage hospital beds, wards and occupancy.</p>
            </div>

            <button className="add-patient-btn" onClick={openAddModal}>
              <Plus size={18} />
              Add New Bed
            </button>
          </div>

          {/* STATISTICS */}
          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon">
                <BedDouble size={23} />
              </div>
              <div>
                <p>Total Beds</p>
                <h2>{totalBeds}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Users size={23} />
              </div>
              <div>
                <p>Occupied Beds</p>
                <h2>{occupiedBeds}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <CheckCircle size={23} />
              </div>
              <div>
                <p>Available Beds</p>
                <h2>{availableBeds}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Wrench size={23} />
              </div>
              <div>
                <p>Under Maintenance</p>
                <h2>{maintenanceBeds}</h2>
              </div>
            </div>

          </div>

          {/* BED DIRECTORY */}
          <div className="panel patient-directory">

            <div className="patient-toolbar">
              <div>
                <h2>Bed Directory</h2>
                <p>View and manage all hospital beds.</p>
              </div>

              <div className="beds-filters">

                <div className="patient-search">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder="Search bed, ward or patient..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="beds-status-filter"
                >
                  <option value="All">All Status</option>
                  <option value="Occupied">Occupied</option>
                  <option value="Available">Available</option>
                  <option value="Maintenance">Maintenance</option>
                </select>

              </div>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Bed Number</th>
                    <th>Ward</th>
                    <th>Bed Type</th>
                    <th>Assigned Patient</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredBeds.length > 0 ? (
                    filteredBeds.map(bed => (
                      <tr key={bed.id}>
                        <td>
                          <strong>{bed.bedNumber}</strong>
                        </td>
                        <td>{bed.ward}</td>
                        <td>{bed.type}</td>
                        <td>{bed.patient || "Not assigned"}</td>
                        <td>
                          <span
                            className={`status ${
                              bed.status === "Occupied"
                                ? "completed"
                                : bed.status === "Available"
                                ? "scheduled"
                                : "cancelled"
                            }`}
                          >
                            {bed.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              title="View bed"
                              onClick={() => openDetails(bed)}
                            >
                              <Eye size={17} />
                            </button>

                            <button
                              title="Edit bed"
                              onClick={() => openEditModal(bed)}
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              title="Delete bed"
                              onClick={() => handleDelete(bed.id)}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" style={{ textAlign: "center" }}>
                        No beds found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>

          {/* WARD OVERVIEW */}
          <div className="panel beds-ward-overview">
            <h2>Ward Overview</h2>

            <div className="ward-overview-grid">
              {[...new Set(beds.map(bed => bed.ward))].map(ward => {
                const wardBeds = beds.filter(bed => bed.ward === ward);

                const occupied = wardBeds.filter(
                  bed => bed.status === "Occupied"
                ).length;

                return (
                  <div className="ward-overview-card" key={ward}>
                    <div className="ward-card-icon">
                      <BedDouble size={23} />
                    </div>

                    <h3>{ward}</h3>

                    <p>
                      {occupied} occupied out of {wardBeds.length} beds
                    </p>

                    <div className="ward-progress">
                      <div
                        style={{
                          width: `${
                            wardBeds.length
                              ? (occupied / wardBeds.length) * 100
                              : 0
                          }%`
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </section>
      </main>

      {/* ADD / EDIT BED MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="patient-modal beds-modal">

            <div className="modal-header">
              <div>
                <h2>
                  {editingBed ? "Edit Bed" : "Add New Bed"}
                </h2>
                <p>Enter the bed information below.</p>
              </div>

              <button onClick={() => setShowModal(false)}>
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-form-grid">

                <div className="form-group">
                  <label>Bed Number</label>
                  <input
                    type="text"
                    name="bedNumber"
                    placeholder="e.g. B-004"
                    value={formData.bedNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Ward</label>
                  <select
                    name="ward"
                    value={formData.ward}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Ward</option>
                    <option value="General Ward">General Ward</option>
                    <option value="ICU">ICU</option>
                    <option value="Private Ward">Private Ward</option>
                    <option value="Maternity Ward">Maternity Ward</option>
                    <option value="Paediatric Ward">Paediatric Ward</option>
                    <option value="Surgical Ward">Surgical Ward</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Bed Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                  >
                    <option value="Standard">Standard</option>
                    <option value="ICU">ICU</option>
                    <option value="Private">Private</option>
                    <option value="Maternity">Maternity</option>
                    <option value="Paediatric">Paediatric</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Assigned Patient</label>
                  <input
                    type="text"
                    name="patient"
                    placeholder="Patient name (optional)"
                    value={formData.patient}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Bed Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>

              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="add-patient-btn">
                  {editingBed ? "Save Changes" : "Add Bed"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* BED DETAILS MODAL */}
      {showDetails && selectedBed && (
        <div className="modal-overlay">
          <div className="patient-modal beds-modal">

            <div className="modal-header">
              <div>
                <h2>Bed Details</h2>
                <p>Information about this hospital bed.</p>
              </div>

              <button onClick={() => setShowDetails(false)}>
                <X size={21} />
              </button>
            </div>

            <div className="patient-details-grid">
              <div>
                <span>Bed Number</span>
                <strong>{selectedBed.bedNumber}</strong>
              </div>

              <div>
                <span>Ward</span>
                <strong>{selectedBed.ward}</strong>
              </div>

              <div>
                <span>Bed Type</span>
                <strong>{selectedBed.type}</strong>
              </div>

              <div>
                <span>Assigned Patient</span>
                <strong>{selectedBed.patient || "Not assigned"}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{selectedBed.status}</strong>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="cancel-btn"
                onClick={() => setShowDetails(false)}
              >
                Close
              </button>

              <button
                className="add-patient-btn"
                onClick={() => {
                  setShowDetails(false);
                  openEditModal(selectedBed);
                }}
              >
                <Pencil size={16} />
                Edit Bed
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default BedsWards;
