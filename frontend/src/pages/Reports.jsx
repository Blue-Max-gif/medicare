
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import {
  FileText,
  Users,
  CalendarDays,
  UserRound,
  Bed,
  Download,
  Search,
  TrendingUp,
  Activity,
  Clock,
  CheckCircle,
  XCircle
} from "lucide-react";

import "../styles/dashboard.css";
import "../styles/reports.css";

function Reports() {
  const [activeReport, setActiveReport] = useState("All Reports");
  const [searchTerm, setSearchTerm] = useState("");

  const reportStats = [
    {
      title: "Total Patients",
      value: "2,450",
      change: "+12.5%",
      icon: Users,
      color: "blue"
    },
    {
      title: "Appointments",
      value: "1,280",
      change: "+8.2%",
      icon: CalendarDays,
      color: "green"
    },
    {
      title: "Active Doctors",
      value: "48",
      change: "+4.5%",
      icon: UserRound,
      color: "purple"
    },
    {
      title: "Bed Occupancy",
      value: "78%",
      change: "+2.4%",
      icon: Bed,
      color: "orange"
    }
  ];

  const reports = [
    {
      id: 1,
      name: "Patient Registration Report",
      category: "Patients",
      description: "Summary of registered patients and patient records.",
      date: "12 Dec 2026",
      status: "Available"
    },
    {
      id: 2,
      name: "Appointment Summary Report",
      category: "Appointments",
      description: "Overview of scheduled, completed and cancelled appointments.",
      date: "12 Dec 2026",
      status: "Available"
    },
    {
      id: 3,
      name: "Doctors Activity Report",
      category: "Doctors",
      description: "Summary of doctor activities and patient consultations.",
      date: "11 Dec 2026",
      status: "Available"
    },
    {
      id: 4,
      name: "Beds and Wards Report",
      category: "Beds & Wards",
      description: "Overview of available beds and occupied wards.",
      date: "10 Dec 2026",
      status: "Available"
    },
    {
      id: 5,
      name: "Monthly Hospital Report",
      category: "General",
      description: "Overall hospital performance and monthly activities.",
      date: "09 Dec 2026",
      status: "Available"
    },
    {
      id: 6,
      name: "Patient Discharge Report",
      category: "Patients",
      description: "Summary of discharged patients.",
      date: "08 Dec 2026",
      status: "Available"
    }
  ];

  const categories = [
    "All Reports",
    "Patients",
    "Appointments",
    "Doctors",
    "Beds & Wards",
    "General"
  ];

  const filteredReports = reports.filter((report) => {
    const matchesCategory =
      activeReport === "All Reports" ||
      report.category === activeReport;

    const matchesSearch =
      report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleDownload = (report) => {
    const content = [
      "MEDICARE HOSPITAL MANAGEMENT SYSTEM",
      report.name,
      "Generated: " + new Date().toLocaleDateString(),
      "",
      "Description: " + report.description,
      "Category: " + report.category,
      "Report Date: " + report.date,
      "Status: " + report.status,
      "",
      "Note: This is a sample report generated using demonstration data."
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain"
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = report.name.replace(/\s+/g, "_") + ".txt";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="reports-page-content">

        <div className="reports-header">
          <div>
            <h1>Reports</h1>
            <p>Monitor hospital performance and generate reports.</p>
          </div>

          <div className="reports-date">
            <CalendarDays size={18} />
            <span>{new Date().toLocaleDateString()}</span>
          </div>
        </div>

        <div className="reports-stats-grid">
          {reportStats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div className="reports-stat-card" key={index}>
                <div className={`reports-stat-icon ${stat.color}`}>
                  <Icon size={23} />
                </div>

                <div className="reports-stat-details">
                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                  <span>
                    <TrendingUp size={14} />
                    {stat.change} from last month
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="reports-overview">
          <div className="reports-section-heading">
            <div>
              <h2>Hospital Overview</h2>
              <p>Summary of hospital activities.</p>
            </div>
            <Activity size={22} />
          </div>

          <div className="overview-grid">
            <div className="overview-item">
              <div className="overview-icon blue">
                <Users size={20} />
              </div>
              <div>
                <h3>2,450</h3>
                <p>Registered Patients</p>
              </div>
            </div>

            <div className="overview-item">
              <div className="overview-icon green">
                <CheckCircle size={20} />
              </div>
              <div>
                <h3>960</h3>
                <p>Completed Appointments</p>
              </div>
            </div>

            <div className="overview-item">
              <div className="overview-icon orange">
                <Clock size={20} />
              </div>
              <div>
                <h3>120</h3>
                <p>Pending Appointments</p>
              </div>
            </div>

            <div className="overview-item">
              <div className="overview-icon red">
                <XCircle size={20} />
              </div>
              <div>
                <h3>35</h3>
                <p>Cancelled Appointments</p>
              </div>
            </div>
          </div>
        </div>

        <div className="reports-list-section">
          <div className="reports-section-heading">
            <div>
              <h2>Available Reports</h2>
              <p>View and download hospital reports.</p>
            </div>
            <FileText size={22} />
          </div>

          <div className="reports-toolbar">
            <div className="reports-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="reports-filter-tabs">
            {categories.map((category) => (
              <button
                key={category}
                className={activeReport === category ? "active" : ""}
                onClick={() => setActiveReport(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="reports-table-wrapper">
            <table className="reports-table">
              <thead>
                <tr>
                  <th>Report Name</th>
                  <th>Category</th>
                  <th>Date Created</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredReports.length > 0 ? (
                  filteredReports.map((report) => (
                    <tr key={report.id}>
                      <td>
                        <div className="report-name-cell">
                          <div className="report-file-icon">
                            <FileText size={19} />
                          </div>
                          <div>
                            <strong>{report.name}</strong>
                            <p>{report.description}</p>
                          </div>
                        </div>
                      </td>

                      <td>{report.category}</td>
                      <td>{report.date}</td>

                      <td>
                        <span className="report-status">
                          {report.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="report-download-btn"
                          onClick={() => handleDownload(report)}
                        >
                          <Download size={16} />
                          Download
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="reports-empty">
                      No reports found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}

export default Reports;
