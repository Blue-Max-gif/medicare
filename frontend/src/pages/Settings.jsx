
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import {
  Settings as SettingsIcon,
  Building2,
  UserRound,
  Bell,
  ShieldCheck,
  SlidersHorizontal,
  Save,
  Camera,
  Mail,
  Phone,
  MapPin,
  Lock,
  Eye,
  EyeOff,
  CheckCircle
} from "lucide-react";

import "../styles/dashboard.css";
import "../styles/settings.css";

function Settings() {
  const [activeTab, setActiveTab] = useState("General");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  const [hospital, setHospital] = useState({
    name: "MediCare Hospital",
    email: "info@medicare.com",
    phone: "+254 700 000 000",
    address: "Kenya"
  });

  const [profile, setProfile] = useState({
    name: "Administrator",
    email: "admin@medicare.com",
    role: "System Administrator"
  });

  const [notifications, setNotifications] = useState({
    appointments: true,
    patients: true,
    reports: false,
    system: true
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    dateFormat: "DD/MM/YYYY",
    theme: "Light"
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: ""
  });

  const tabs = [
    { name: "General", icon: Building2 },
    { name: "Profile", icon: UserRound },
    { name: "Notifications", icon: Bell },
    { name: "Security", icon: ShieldCheck },
    { name: "Preferences", icon: SlidersHorizontal }
  ];

  const handleSave = () => {
    if (activeTab === "Security") {
      if (!password.current || !password.new || !password.confirm) {
        alert("Please fill in all password fields.");
        return;
      }

      if (password.new !== password.confirm) {
        alert("New password and confirmation do not match.");
        return;
      }

      alert("Password form validated. Connect authentication to change your password.");
      return;
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const updateHospital = (field, value) => {
    setHospital({ ...hospital, [field]: value });
  };

  const updateProfile = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  const updatePreference = (field, value) => {
    setPreferences({ ...preferences, [field]: value });
  };

  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="settings-page-content">

        <div className="settings-header">
          <div>
            <h1>Settings</h1>
            <p>Manage your hospital system settings and preferences.</p>
          </div>

          <div className="settings-header-icon">
            <SettingsIcon size={22} />
          </div>
        </div>

        <div className="settings-layout">

          <div className="settings-navigation">
            <h3>SETTINGS MENU</h3>

            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.name}
                  className={
                    activeTab === tab.name
                      ? "settings-tab active"
                      : "settings-tab"
                  }
                  onClick={() => setActiveTab(tab.name)}
                >
                  <Icon size={19} />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          <div className="settings-main">

            {saved && (
              <div className="settings-success">
                <CheckCircle size={18} />
                Settings saved in this session.
              </div>
            )}

            {activeTab === "General" && (
              <section className="settings-section">
                <div className="settings-section-heading">
                  <div>
                    <h2>General Settings</h2>
                    <p>Manage your hospital information.</p>
                  </div>
                  <Building2 size={23} />
                </div>

                <div className="settings-form">

                  <div className="settings-field">
                    <label>Hospital Name</label>
                    <input
                      value={hospital.name}
                      onChange={(e) => updateHospital("name", e.target.value)}
                    />
                  </div>

                  <div className="settings-field">
                    <label>Hospital Email</label>
                    <div className="settings-input-icon">
                      <Mail size={17} />
                      <input
                        type="email"
                        value={hospital.email}
                        onChange={(e) => updateHospital("email", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="settings-field">
                    <label>Phone Number</label>
                    <div className="settings-input-icon">
                      <Phone size={17} />
                      <input
                        value={hospital.phone}
                        onChange={(e) => updateHospital("phone", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="settings-field">
                    <label>Hospital Address</label>
                    <div className="settings-input-icon">
                      <MapPin size={17} />
                      <input
                        value={hospital.address}
                        onChange={(e) => updateHospital("address", e.target.value)}
                      />
                    </div>
                  </div>

                </div>
              </section>
            )}

            {activeTab === "Profile" && (
              <section className="settings-section">
                <div className="settings-section-heading">
                  <div>
                    <h2>Profile Settings</h2>
                    <p>Manage your administrator profile.</p>
                  </div>
                  <UserRound size={23} />
                </div>

                <div className="profile-avatar">
                  <div className="profile-avatar-circle">
                    <UserRound size={35} />
                  </div>
                  <div>
                    <h3>{profile.name}</h3>
                    <p>{profile.role}</p>
                  </div>
                  <button type="button" className="avatar-edit-btn">
                    <Camera size={16} />
                    Edit
                  </button>
                </div>

                <div className="settings-form">
                  <div className="settings-field">
                    <label>Full Name</label>
                    <input
                      value={profile.name}
                      onChange={(e) => updateProfile("name", e.target.value)}
                    />
                  </div>

                  <div className="settings-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => updateProfile("email", e.target.value)}
                    />
                  </div>

                  <div className="settings-field">
                    <label>Role</label>
                    <input value={profile.role} disabled />
                  </div>
                </div>
              </section>
            )}

            {activeTab === "Notifications" && (
              <section className="settings-section">
                <div className="settings-section-heading">
                  <div>
                    <h2>Notification Settings</h2>
                    <p>Choose the notifications you want to receive.</p>
                  </div>
                  <Bell size={23} />
                </div>

                <div className="notification-list">

                  {[
                    {
                      key: "appointments",
                      title: "Appointment Notifications",
                      description: "Receive updates about new and upcoming appointments."
                    },
                    {
                      key: "patients",
                      title: "Patient Notifications",
                      description: "Receive notifications about patient registration and updates."
                    },
                    {
                      key: "reports",
                      title: "Report Notifications",
                      description: "Receive updates when hospital reports are available."
                    },
                    {
                      key: "system",
                      title: "System Notifications",
                      description: "Receive important system updates and announcements."
                    }
                  ].map((item) => (
                    <div className="notification-item" key={item.key}>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>

                      <label className="settings-switch">
                        <input
                          type="checkbox"
                          checked={notifications[item.key]}
                          onChange={(e) =>
                            setNotifications({
                              ...notifications,
                              [item.key]: e.target.checked
                            })
                          }
                        />
                        <span className="settings-slider"></span>
                      </label>
                    </div>
                  ))}

                </div>
              </section>
            )}

            {activeTab === "Security" && (
              <section className="settings-section">
                <div className="settings-section-heading">
                  <div>
                    <h2>Security Settings</h2>
                    <p>Manage your account password.</p>
                  </div>
                  <ShieldCheck size={23} />
                </div>

                <div className="settings-form">

                  <div className="settings-field">
                    <label>Current Password</label>
                    <div className="settings-input-icon">
                      <Lock size={17} />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password.current}
                        onChange={(e) =>
                          setPassword({ ...password, current: e.target.value })
                        }
                        placeholder="Enter current password"
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="settings-field">
                    <label>New Password</label>
                    <input
                      type="password"
                      value={password.new}
                      onChange={(e) =>
                        setPassword({ ...password, new: e.target.value })
                      }
                      placeholder="Enter new password"
                    />
                  </div>

                  <div className="settings-field">
                    <label>Confirm New Password</label>
                    <input
                      type="password"
                      value={password.confirm}
                      onChange={(e) =>
                        setPassword({ ...password, confirm: e.target.value })
                      }
                      placeholder="Confirm new password"
                    />
                  </div>

                </div>
              </section>
            )}

            {activeTab === "Preferences" && (
              <section className="settings-section">
                <div className="settings-section-heading">
                  <div>
                    <h2>System Preferences</h2>
                    <p>Customize how the system appears.</p>
                  </div>
                  <SlidersHorizontal size={23} />
                </div>

                <div className="settings-form">

                  <div className="settings-field">
                    <label>Language</label>
                    <select
                      value={preferences.language}
                      onChange={(e) => updatePreference("language", e.target.value)}
                    >
                      <option>English</option>
                      <option>Swahili</option>
                    </select>
                  </div>

                  <div className="settings-field">
                    <label>Date Format</label>
                    <select
                      value={preferences.dateFormat}
                      onChange={(e) => updatePreference("dateFormat", e.target.value)}
                    >
                      <option>DD/MM/YYYY</option>
                      <option>MM/DD/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>

                  <div className="settings-field">
                    <label>Appearance</label>
                    <select
                      value={preferences.theme}
                      onChange={(e) => updatePreference("theme", e.target.value)}
                    >
                      <option>Light</option>
                      <option>Dark</option>
                    </select>
                  </div>

                </div>
              </section>
            )}

            <div className="settings-footer">
              <button
                className="settings-save-btn"
                onClick={handleSave}
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
}

export default Settings;
