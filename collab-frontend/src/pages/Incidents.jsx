import React, { useEffect, useState } from "react";
import { incidentAPI } from "../services/api";

const STATUS = {
  open:          { color: "var(--red)",    bg: "var(--red-dim)",    label: "Open" },
  investigating: { color: "var(--yellow)", bg: "var(--yellow-dim)", label: "Investigating" },
  resolved:      { color: "var(--green)",  bg: "var(--green-dim)",  label: "Resolved" },
  closed:        { color: "var(--text-dim)", bg: "var(--bg-hover)", label: "Closed" },
};

const PRIORITY = {
  high:   { color: "var(--red)",    label: "P1 HIGH" },
  medium: { color: "var(--yellow)", label: "P2 MED" },
  low:    { color: "var(--green)",  label: "P3 LOW" },
};

const BLANK = { title: "", description: "", priority: "medium", assignedTeam: "backend", category: "backend" };

export default function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(BLANK);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");
  const [filter, setFilter] = useState("all");

  const load = async () => {
    try {
      const { data } = await incidentAPI.getAll();
      setIncidents(data || []);
    } catch { setIncidents([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const createIncident = async e => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true); setErr("");
    try {
      const { data } = await incidentAPI.create(form);
      setIncidents(prev => [data, ...prev]);
      setShowForm(false);
      setForm(BLANK);
    } catch (e) {
      setErr(e.response?.data?.message || "Failed to create incident");
    } finally { setSubmitting(false); }
  };

  const updateStatus = async (id, status) => {
    try {
      const { data } = await incidentAPI.update(id, { status });
      setIncidents(prev => prev.map(i => i._id === id ? data : i));
    } catch {}
  };

  const filtered = filter === "all" ? incidents : incidents.filter(i => i.status === filter);

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    color: "var(--text-primary)",
    fontSize: "13px",
    outline: "none",
    fontFamily: "var(--font-display)",
    transition: "border-color 0.2s",
  };

  const filters = ["all", "open", "investigating", "resolved", "closed"];

  return (
    <div className="page-enter" style={{ padding: "32px 36px", maxWidth: "1000px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <div style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: "1px", marginBottom: "4px" }}>
            TASK SERVICE · :5002
          </div>
          <h1 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.5px" }}>
            Incidents<span style={{ color: "var(--red)" }}>.</span>
          </h1>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: "10px 20px",
            background: showForm ? "var(--bg-hover)" : "var(--red)",
            border: `1px solid ${showForm ? "var(--border)" : "var(--red)"}`,
            borderRadius: "var(--radius)",
            color: "#fff",
            fontSize: "13px",
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {showForm ? "✕ Cancel" : "⚠ Report Incident"}
        </button>
      </div>

      {/* New Incident Form */}
      {showForm && (
        <div style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-light)",
          borderRadius: "var(--radius-lg)",
          padding: "24px",
          marginBottom: "24px",
          animation: "fadeSlide 0.2s ease",
          borderLeftWidth: "3px",
          borderLeftColor: "var(--red)",
        }}>
          <div style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px", marginBottom: "18px", color: "var(--red)" }}>
            REPORT INCIDENT
          </div>
          <form onSubmit={createIncident}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
              <div style={{ gridColumn: "1/-1" }}>
                <input
                  name="title"
                  placeholder="Incident title *"
                  value={form.title}
                  onChange={handle}
                  required
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "var(--red)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
              <div style={{ gridColumn: "1/-1" }}>
                <textarea
                  name="description"
                  placeholder="Describe the issue..."
                  value={form.description}
                  onChange={handle}
                  rows={3}
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={e => (e.target.style.borderColor = "var(--red)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
              <select name="priority" value={form.priority} onChange={handle}
                style={{ ...inputStyle, cursor: "pointer" }}>
                <option value="low">Priority: Low</option>
                <option value="medium">Priority: Medium</option>
                <option value="high">Priority: High (Critical)</option>
              </select>
              <select name="assignedTeam" value={form.assignedTeam} onChange={handle}
                style={{ ...inputStyle, cursor: "pointer" }}>
                <option value="backend">Backend Team</option>
                <option value="frontend">Frontend Team</option>
                <option value="devops">DevOps Team</option>
                <option value="support">Support Team</option>
              </select>
              <select name="category" value={form.category} onChange={handle}
                style={{ ...inputStyle, cursor: "pointer" }}>
                <option value="backend">Backend</option>
                <option value="frontend">Frontend</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="database">Database</option>
                <option value="security">Security</option>
              </select>
            </div>
            {err && <div style={{ color: "var(--red)", fontSize: "13px", marginBottom: "10px" }}>{err}</div>}
            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: "10px 24px",
                background: "var(--red)",
                border: "none",
                borderRadius: "var(--radius)",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 700,
                cursor: submitting ? "not-allowed" : "pointer",
                opacity: submitting ? 0.7 : 1,
                display: "flex", alignItems: "center", gap: "8px",
              }}
            >
              {submitting && <span className="spinner" style={{ width: "14px", height: "14px" }} />}
              {submitting ? "Reporting..." : "Report Incident"}
            </button>
          </form>
        </div>
      )}

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: "6px", marginBottom: "20px", flexWrap: "wrap" }}>
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "6px 14px",
              borderRadius: "20px",
              border: "1px solid",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.3px",
              transition: "all 0.2s",
              background: filter === f ? "var(--accent-dim)" : "transparent",
              borderColor: filter === f ? "var(--accent)" : "var(--border)",
              color: filter === f ? "var(--accent)" : "var(--text-dim)",
            }}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Incidents list */}
      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: "60px" }}>
          <span className="spinner" style={{ width: "32px", height: "32px" }} />
        </div>
      ) : filtered.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "60px",
          color: "var(--text-dim)",
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          border: "1px dashed var(--border)",
          borderRadius: "var(--radius-lg)",
        }}>
          {filter === "all" ? "No incidents reported. System healthy ✓" : `No ${filter} incidents`}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {filtered.map(inc => {
            const st = STATUS[inc.status] || STATUS.open;
            const pr = PRIORITY[inc.priority] || PRIORITY.medium;
            return (
              <div key={inc._id} style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "18px 20px",
                display: "flex",
                alignItems: "flex-start",
                gap: "16px",
                transition: "border-color 0.2s",
                borderLeft: `3px solid ${pr.color}`,
              }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--border-light)")}
                onMouseLeave={e => (e.currentTarget.style.borderLeftColor = pr.color)}
              >
                {/* Priority badge */}
                <div style={{
                  padding: "4px 8px",
                  background: `${pr.color}15`,
                  border: `1px solid ${pr.color}40`,
                  borderRadius: "4px",
                  fontSize: "10px",
                  fontWeight: 700,
                  fontFamily: "var(--font-mono)",
                  color: pr.color,
                  flexShrink: 0,
                  letterSpacing: "0.5px",
                }}>
                  {pr.label}
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "14px", fontWeight: 600, marginBottom: "4px" }}>{inc.title}</div>
                  {inc.description && (
                    <div style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "8px", lineHeight: 1.5 }}>
                      {inc.description}
                    </div>
                  )}
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
                    {inc.assignedTeam && (
                      <span style={{
                        fontSize: "11px", fontFamily: "var(--font-mono)",
                        color: "var(--text-dim)",
                        padding: "2px 8px",
                        background: "var(--bg-secondary)",
                        borderRadius: "20px",
                        border: "1px solid var(--border)",
                      }}>
                        #{inc.assignedTeam}
                      </span>
                    )}
                    {inc.category && (
                      <span style={{ fontSize: "11px", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                        {inc.category}
                      </span>
                    )}
                    {inc.createdAt && (
                      <span style={{ fontSize: "11px", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                        {new Date(inc.createdAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>

                {/* Status selector */}
                <select
                  value={inc.status}
                  onChange={e => updateStatus(inc._id, e.target.value)}
                  style={{
                    padding: "6px 10px",
                    background: st.bg,
                    border: `1px solid ${st.color}40`,
                    borderRadius: "var(--radius)",
                    color: st.color,
                    fontSize: "12px",
                    fontWeight: 600,
                    fontFamily: "var(--font-display)",
                    cursor: "pointer",
                    outline: "none",
                    flexShrink: 0,
                  }}
                >
                  <option value="open">Open</option>
                  <option value="investigating">Investigating</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}