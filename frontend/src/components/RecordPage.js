import React, { useState } from "react";
import { Plus, Search, Eye, Pencil, Trash2 } from "lucide-react";
import Layout from "./Layout.js";
import Modal from "./Modal.js";
import { api } from "../api.js";
import { useApi } from "../utils/useApi.js";

// The list, search, add, edit, view and delete screen shared by the record pages.
export default function RecordPage({
  title, subtitle, noun, path,
  columns,        // [{ label, render(record), search(record) }]
  fields,         // [{ name, label, type, options, required, min, max, placeholder }]
  emptyForm,
  toForm,         // record -> form values
  toBody = form => form,
  stats,          // records => StatCard elements
  extra,          // records => extra content under the table
  filterKey,      // { label, options, value(record) }
  canCreate = true,
  canEdit = true,
  canDelete = false
}) {
  const { data, error, loading, reload } = useApi(path);
  const records = data || [];

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editing, setEditing] = useState(null);   // null = closed, {} = new record
  const [viewing, setViewing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  const term = search.trim().toLowerCase();
  const visible = records.filter(record =>
    (filter === "All" || filterKey.value(record) === filter) &&
    columns.some(column =>
      String((column.search || column.render)(record) ?? "").toLowerCase().includes(term)
    )
  );

  const openForm = record => {
    setForm(record ? toForm(record) : emptyForm);
    setFormError("");
    setViewing(null);
    setEditing(record || {});
  };

  const handleSubmit = async event => {
    event.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      await api(editing._id ? `${path}/${editing._id}` : path, {
        method: editing._id ? "PUT" : "POST",
        body: toBody(form)
      });
      setEditing(null);
      setActionError("");
      reload();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async record => {
    if (!window.confirm(`Are you sure you want to delete this ${noun}?`)) return;
    setActionError("");
    try {
      await api(`${path}/${record._id}`, { method: "DELETE" });
      reload();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const update = (name, value) => {
    const field = fields.find(item => item.name === name);
    setForm(previous => ({ ...previous, [name]: value, ...field.also?.(value) }));
  };

  return (
    <Layout title={title} subtitle={subtitle}>
      <div className="page-heading">
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {canCreate && (
          <button type="button" className="add-patient-btn" onClick={() => openForm(null)}>
            <Plus size={18} /> Add {noun}
          </button>
        )}
      </div>

      {(error || actionError) && <div className="alert" role="alert">{actionError || error}</div>}

      <div className="stats-grid">{stats(records)}</div>

      <div className="panel">
        <div className="toolbar">
          <h3>{visible.length} of {records.length} shown</h3>
          <div className="toolbar-controls">
            <label className="search-box">
              <Search size={18} />
              <input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
            </label>
            {filterKey && (
              <select aria-label={filterKey.label} value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="All">All {filterKey.label}</option>
                {filterKey.options.map(option => <option key={option}>{option}</option>)}
              </select>
            )}
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                {columns.map(column => <th key={column.label}>{column.label}</th>)}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map(record => (
                <tr key={record._id}>
                  {columns.map(column => (
                    <td key={column.label}>
                      {column.badge
                        ? <Badge value={column.render(record)} />
                        : column.render(record)}
                    </td>
                  ))}
                  <td>
                    <div className="action-buttons">
                      <button type="button" title="View" onClick={() => setViewing(record)}><Eye size={16} /></button>
                      {canEdit && (
                        <button type="button" title="Edit" onClick={() => openForm(record)}><Pencil size={16} /></button>
                      )}
                      {canDelete && (
                        <button type="button" title="Delete" className="delete-action" onClick={() => handleDelete(record)}>
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={columns.length + 1} className="empty-state">
                    {loading ? "Loading..." : "No records found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {extra?.(records)}

      {editing && (
        <Modal title={`${editing._id ? "Edit" : "Add"} ${noun}`} onClose={() => setEditing(null)}>
          {formError && <div className="alert" role="alert">{formError}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              {fields.map(field => (
                <label className="form-group" key={field.name}>
                  <span>{field.label}</span>
                  {field.type === "select" ? (
                    <select
                      value={form[field.name]}
                      required={field.required}
                      disabled={field.disabled?.(form)}
                      onChange={e => update(field.name, e.target.value)}
                    >
                      {field.placeholder && <option value="">{field.placeholder}</option>}
                      {(typeof field.options === "function" ? field.options(editing) : field.options).map(option =>
                        typeof option === "string"
                          ? <option key={option}>{option}</option>
                          : <option key={option.value} value={option.value}>{option.label}</option>
                      )}
                    </select>
                  ) : (
                    <input
                      type={field.type || "text"}
                      value={form[field.name]}
                      required={field.required}
                      min={field.min}
                      max={field.max}
                      placeholder={field.placeholder}
                      onChange={e => update(field.name, e.target.value)}
                    />
                  )}
                </label>
              ))}
            </div>
            <div className="modal-actions">
              <button type="button" className="cancel-btn" onClick={() => setEditing(null)}>Cancel</button>
              <button type="submit" className="add-patient-btn" disabled={saving}>
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {viewing && (
        <Modal title={`${noun} details`} onClose={() => setViewing(null)}>
          <dl className="details">
            {columns.map(column => (
              <div key={column.label}>
                <dt>{column.label}</dt>
                <dd>{column.render(viewing) || "Not provided"}</dd>
              </div>
            ))}
          </dl>
          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={() => setViewing(null)}>Close</button>
            {canEdit && (
              <button type="button" className="add-patient-btn" onClick={() => openForm(viewing)}>Edit</button>
            )}
          </div>
        </Modal>
      )}
    </Layout>
  );
}

export function Badge({ value }) {
  return <span className={`status ${String(value).toLowerCase().replace(/\s+/g, "-")}`}>{value}</span>;
}
