
import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/dashboard.css";

import {
  Users,
  UserRound,
  CalendarDays,
  Bed,
  Bell,
  Search,
  Menu
} from "lucide-react";

function Dashboard() {
  const statistics = [
    {
      title: "Total Patients",
      value: "2,450",
      change: "+12.5%",
      icon: <Users />,
      color: "blue"
    },
    {
      title: "Total Doctors",
      value: "85",
      change: "+5.2%",
      icon: <UserRound />,
      color: "green"
    },
    {
      title: "Appointments",
      value: "128",
      change: "+8.4%",
      icon: <CalendarDays />,
      color: "purple"
    },
    {
      title: "Available Beds",
      value: "64",
      change: "72% occupied",
      icon: <Bed />,
      color: "orange"
    }
  ];

  const patients = [
    ["PT001", "John Kamau", "Male", "28", "Malaria", "Active"],
    ["PT002", "Mary Wanjiku", "Female", "34", "Flu", "Active"],
    ["PT003", "David Otieno", "Male", "45", "Diabetes", "Pending"],
    ["PT004", "Grace Achieng", "Female", "29", "Checkup", "Active"],
    ["PT005", "Peter Mwangi", "Male", "51", "Hypertension", "Active"]
  ];

  return (
    <div className="dashboard-container">

      <Sidebar />

      <main className="main-content">

        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu">
              <Menu />
            </button>

            <div>
              <h2>Dashboard Overview</h2>
              <p>Welcome back, Administrator!</p>
            </div>
          </div>

          <div className="topbar-right">
            <div className="search-box">
              <Search size={18} />
              <input placeholder="Search anything..." />
            </div>

            <button className="notification">
              <Bell size={20} />
              <span></span>
            </button>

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
              <h1>Hospital Overview</h1>
              <p>Monitor your hospital activities and performance.</p>
            </div>

            <button className="date-button">
              <CalendarDays size={17} />
              December 2026
            </button>
          </div>

          <div className="stats-grid">
            {statistics.map((stat, index) => (
              <div className="stat-card" key={index}>
                <div className={`stat-icon ${stat.color}`}>
                  {stat.icon}
                </div>

                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
                <span className="stat-change">
                  {stat.change}
                </span>
              </div>
            ))}
          </div>

          <div className="content-grid">

            <div className="panel patients-panel">
              <div className="panel-header">
                <div>
                  <h3>Recent Patients</h3>
                  <p>Recently registered patients</p>
                </div>

                <button className="view-all">View All</button>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Patient ID</th>
                      <th>Name</th>
                      <th>Gender</th>
                      <th>Age</th>
                      <th>Condition</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {patients.map((patient, index) => (
                      <tr key={index}>
                        {patient.map((item, i) => (
                          <td key={i}>
                            {i === 5 ? (
                              <span className={`status ${item.toLowerCase()}`}>
                                {item}
                              </span>
                            ) : item}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="panel appointments-panel">
              <div className="panel-header">
                <div>
                  <h3>Today's Appointments</h3>
                  <p>Scheduled consultations</p>
                </div>
              </div>

              <div className="appointment-item">
                <div className="appointment-time">09:00 AM</div>
                <div>
                  <h4>John Kamau</h4>
                  <p>Dr. James Mwangi</p>
                </div>
              </div>

              <div className="appointment-item">
                <div className="appointment-time">10:30 AM</div>
                <div>
                  <h4>Mary Wanjiku</h4>
                  <p>Dr. Sarah Otieno</p>
                </div>
              </div>

              <div className="appointment-item">
                <div className="appointment-time">12:00 PM</div>
                <div>
                  <h4>Peter Mwangi</h4>
                  <p>Dr. David Kimani</p>
                </div>
              </div>

              <div className="appointment-item">
                <div className="appointment-time">02:30 PM</div>
                <div>
                  <h4>Grace Achieng</h4>
                  <p>Dr. Michael Ouma</p>
                </div>
              </div>

            </div>
          </div>

        </section>
      </main>
    </div>
  );
}

export default Dashboard;
