import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import Layout from "../components/Layout.js";
import { api, TOKEN_KEY } from "../api.js";
import { useAuth } from "../context/AuthContext.js";
import { useApi } from "../utils/useApi.js";

// Runs a save and shows the result above the form.
function useSave() {
  const [message, setMessage] = useState(null);
  const [saving, setSaving] = useState(false);

  const save = async (action, success = "Saved.") => {
    setSaving(true);
    setMessage(null);
    try {
      await action();
      setMessage({ text: success, type: "success" });
    } catch (err) {
      setMessage({ text: err.message, type: "" });
    } finally {
      setSaving(false);
    }
  };

  const banner = message && <div className={`alert ${message.type}`} role="status">{message.text}</div>;
  return { save, saving, banner };
}

function Field({ label, ...props }) {
  return (
    <label className="form-group">
      <span>{label}</span>
      <input {...props} />
    </label>
  );
}

function General() {
  const { isAdmin } = useAuth();
  const { data, error } = useApi("/hospital");
  if (!data) return <p>{error || "Loading..."}</p>;
  return <HospitalForm initial={data} readOnly={!isAdmin} />;
}

function HospitalForm({ initial, readOnly }) {
  const [form, setForm] = useState(initial);
  const { save, saving, banner } = useSave();
  const bind = name => ({
    value: form[name], disabled: readOnly,
    onChange: e => setForm({ ...form, [name]: e.target.value })
  });

  return (
    <form onSubmit={e => { e.preventDefault(); save(() => api("/hospital", { method: "PUT", body: form })); }}>
      <h2>General Settings</h2>
      {banner}
      {readOnly && <p>Only an administrator can change these.</p>}
      <div className="form-grid">
        <Field label="Hospital Name" required {...bind("name")} />
        <Field label="Hospital Email" type="email" {...bind("email")} />
        <Field label="Phone Number" {...bind("phone")} />
        <Field label="Address" {...bind("address")} />
      </div>
      {!readOnly && <button className="add-patient-btn" disabled={saving}>Save Changes</button>}
    </form>
  );
}

// Profile, notifications and preferences all save to the signed-in user.
function AccountForm({ title, initial, children }) {
  const { setUser } = useAuth();
  const [form, setForm] = useState(initial);
  const { save, saving, banner } = useSave();

  const submit = e => {
    e.preventDefault();
    save(async () => {
      const data = await api("/auth/profile", { method: "PUT", body: form });
      setUser(data.user);
    });
  };

  return (
    <form onSubmit={submit}>
      <h2>{title}</h2>
      {banner}
      {children(form, setForm)}
      <button className="add-patient-btn" disabled={saving}>Save Changes</button>
    </form>
  );
}

function Profile() {
  const { user } = useAuth();
  return (
    <AccountForm title="Profile Settings" initial={{ name: user.name, email: user.email }}>
      {(form, setForm) => (
        <div className="form-grid">
          <Field label="Full Name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <Field label="Email Address" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <Field label="Role" disabled value={user.role === "admin" ? "Administrator" : "Staff"} />
        </div>
      )}
    </AccountForm>
  );
}

function Notifications() {
  const { user } = useAuth();
  return (
    <AccountForm title="Notification Preferences" initial={{ notifications: user.notifications }}>
      {(form, setForm) => (
        <>
          <p>Your choices are saved. Sending notifications is not built yet.</p>
          {["appointments", "patients", "reports", "system"].map(key => (
            <label className="check-row" key={key}>
              <input type="checkbox" checked={form.notifications[key]}
                onChange={e => setForm({ notifications: { ...form.notifications, [key]: e.target.checked } })} />
              <span>{key[0].toUpperCase() + key.slice(1)} notifications</span>
            </label>
          ))}
        </>
      )}
    </AccountForm>
  );
}

function Preferences() {
  const { user } = useAuth();
  return (
    <AccountForm title="System Preferences" initial={{ preferences: user.preferences }}>
      {(form, setForm) => {
        const choice = (name, label, options) => (
          <label className="form-group">
            <span>{label}</span>
            <select value={form.preferences[name]}
              onChange={e => setForm({ preferences: { ...form.preferences, [name]: e.target.value } })}>
              {options.map(option => <option key={option}>{option}</option>)}
            </select>
          </label>
        );
        return (
          <div className="form-grid">
            {choice("dateFormat", "Date Format", ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"])}
            {choice("theme", "Appearance", ["Light", "Dark"])}
          </div>
        );
      }}
    </AccountForm>
  );
}

function Security() {
  const empty = { currentPassword: "", newPassword: "", confirm: "" };
  const [form, setForm] = useState(empty);
  const { save, saving, banner } = useSave();
  const bind = name => ({
    type: "password", required: true, value: form[name],
    onChange: e => setForm({ ...form, [name]: e.target.value })
  });

  const submit = e => {
    e.preventDefault();
    save(async () => {
      if (form.newPassword !== form.confirm) throw new Error("New password and confirmation do not match.");
      const data = await api("/auth/password", { method: "PUT", body: form });
      localStorage.setItem(TOKEN_KEY, data.token);
      setForm(empty);
    }, "Password changed.");
  };

  return (
    <form onSubmit={submit}>
      <h2>Change Password</h2>
      {banner}
      <div className="form-grid">
        <Field label="Current Password" autoComplete="current-password" {...bind("currentPassword")} />
        <Field label="New Password (8+ characters)" autoComplete="new-password" minLength={8} {...bind("newPassword")} />
        <Field label="Confirm New Password" autoComplete="new-password" {...bind("confirm")} />
      </div>
      <button className="add-patient-btn" disabled={saving}>Change Password</button>
    </form>
  );
}

function StaffAccounts() {
  const empty = { name: "", email: "", password: "", role: "staff" };
  const { user } = useAuth();
  const { data, error, reload } = useApi("/users");
  const [form, setForm] = useState(empty);
  const { save, saving, banner } = useSave();
  const bind = name => ({ required: true, value: form[name], onChange: e => setForm({ ...form, [name]: e.target.value }) });

  const submit = e => {
    e.preventDefault();
    save(async () => {
      await api("/users", { method: "POST", body: form });
      setForm(empty);
      reload();
    }, "Account created.");
  };

  const remove = account => {
    if (!window.confirm(`Delete the account for ${account.name}?`)) return;
    save(async () => {
      await api(`/users/${account.id}`, { method: "DELETE" });
      reload();
    }, "Account deleted.");
  };

  return (
    <>
      <h2>Staff Accounts</h2>
      {banner}
      {error && <div className="alert">{error}</div>}
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr></thead>
          <tbody>
            {(data || []).map(account => (
              <tr key={account.id}>
                <td>{account.name}</td>
                <td>{account.email}</td>
                <td>{account.role}</td>
                <td className="action-buttons">
                  {account.id !== user.id && (
                    <button type="button" title="Delete account" className="delete-action" onClick={() => remove(account)}>
                      <Trash2 size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={submit}>
        <h3>Add an account</h3>
        <div className="form-grid">
          <Field label="Full Name" {...bind("name")} />
          <Field label="Email Address" type="email" autoComplete="off" {...bind("email")} />
          <Field label="Temporary Password (8+ characters)" type="password" autoComplete="new-password" minLength={8} {...bind("password")} />
          <label className="form-group">
            <span>Role</span>
            <select {...bind("role")}>
              <option value="staff">Staff</option>
              <option value="admin">Administrator</option>
            </select>
          </label>
        </div>
        <button className="add-patient-btn" disabled={saving}>Create Account</button>
      </form>
    </>
  );
}

const tabs = { General, Profile, Notifications, Security, Preferences, "Staff Accounts": StaffAccounts };

export default function Settings() {
  const { isAdmin } = useAuth();
  const [active, setActive] = useState("General");
  const Panel = tabs[active];

  return (
    <Layout title="Settings" subtitle="Manage your hospital system settings and preferences.">
      <div className="settings-layout">
        <div className="panel settings-menu">
          {Object.keys(tabs)
            .filter(name => isAdmin || name !== "Staff Accounts")
            .map(name => (
              <button key={name} type="button" className={name === active ? "active" : ""} onClick={() => setActive(name)}>
                {name}
              </button>
            ))}
        </div>
        <div className="panel"><Panel /></div>
      </div>
    </Layout>
  );
}
