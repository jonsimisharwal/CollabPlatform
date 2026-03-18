import React, { useEffect, useState } from "react";
import { taskAPI } from "../services/api";
import TaskCard from "../components/TaskCard";

const COLUMNS = [
  { key: "todo",        label: "Todo",        color: "var(--text-dim)" },
  { key: "in-progress", label: "In Progress", color: "var(--cyan)" },
  { key: "done",        label: "Done",        color: "var(--green)" },
];

const BLANK = { title: "", description: "", assignedTo: "", priority: "medium", deadline: "", status: "todo" };

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(BLANK);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      const { data } = await taskAPI.getAll();
      setTasks(data || []);
    } catch { setTasks([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const createTask = async e => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true); setErr("");
    try {
      const { data } = await taskAPI.create(form);
      setTasks(prev => [...prev, data]);
      setShowForm(false);
      setForm(BLANK);
    } catch (e) {
      setErr(e.response?.data?.message || "Failed to create task");
    } finally { setSubmitting(false); }
  };

  const changeStatus = async (id, status) => {
    try {
      const { data } = await taskAPI.update(id, { status });
      setTasks(prev => prev.map(t => t._id === id ? data : t));
    } catch {}
  };

  const deleteTask = async (id) => {
    try {
      await taskAPI.delete(id);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch {}
  };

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

  return (
    <div className="page-enter" style={{ padding: "32px 36px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "28px" }}>
        <div>
          <div style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: "1px", marginBottom: "4px" }}>
            TASK SERVICE · :5002
          </div>
          <h1 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.5px" }}>
            Task Board<span style={{ color: "var(--accent)" }}>.</span>
          </h1>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: "10px 20px",
            background: showForm ? "var(--bg-hover)" : "var(--accent)",
            border: `1px solid ${showForm ? "var(--border)" : "var(--accent)"}`,
            borderRadius: "var(--radius)",
            color: "#fff",
            fontSize: "13px",
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {showForm ? "✕ Cancel" : "+ New Task"}
        </button>
      </div>

      {/* New Task Form */}
      {showForm && (
        <div style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-light)",
          borderRadius: "var(--radius-lg)",
          padding: "24px",
          marginBottom: "24px",
          animation: "fadeSlide 0.2s ease",
        }}>
          <div style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px", marginBottom: "18px", color: "var(--text-secondary)" }}>
            CREATE TASK
          </div>
          <form onSubmit={createTask}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
              <div style={{ gridColumn: "1/-1" }}>
                <input
                  name="title"
                  placeholder="Task title *"
                  value={form.title}
                  onChange={handle}
                  required
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "var(--accent)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
              <div style={{ gridColumn: "1/-1" }}>
                <textarea
                  name="description"
                  placeholder="Description (optional)"
                  value={form.description}
                  onChange={handle}
                  rows={2}
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={e => (e.target.style.borderColor = "var(--accent)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
              <input
                name="assignedTo"
                placeholder="Assign to (email or name)"
                value={form.assignedTo}
                onChange={handle}
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = "var(--accent)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              />
              <input
                name="deadline"
                type="date"
                value={form.deadline}
                onChange={handle}
                style={{ ...inputStyle, colorScheme: "dark" }}
                onFocus={e => (e.target.style.borderColor = "var(--accent)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              />
              <select name="priority" value={form.priority} onChange={handle}
                style={{ ...inputStyle, cursor: "pointer" }}
                onFocus={e => (e.target.style.borderColor = "var(--accent)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              >
                <option value="low">Priority: Low</option>
                <option value="medium">Priority: Medium</option>
                <option value="high">Priority: High</option>
              </select>
              <select name="status" value={form.status} onChange={handle}
                style={{ ...inputStyle, cursor: "pointer" }}
                onFocus={e => (e.target.style.borderColor = "var(--accent)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              >
                <option value="todo">Status: Todo</option>
                <option value="in-progress">Status: In Progress</option>
                <option value="done">Status: Done</option>
              </select>
            </div>
            {err && <div style={{ color: "var(--red)", fontSize: "13px", marginBottom: "10px" }}>{err}</div>}
            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: "10px 24px",
                background: "var(--accent)",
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
              {submitting ? "Creating..." : "Create Task"}
            </button>
          </form>
        </div>
      )}

      {/* Kanban Columns */}
      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: "60px" }}>
          <span className="spinner" style={{ width: "32px", height: "32px" }} />
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", alignItems: "start" }}>
          {COLUMNS.map(col => {
            const colTasks = tasks.filter(t => t.status === col.key);
            return (
              <div key={col.key} style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
              }}>
                {/* Column header */}
                <div style={{
                  padding: "16px 18px",
                  borderBottom: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: col.color }} />
                    <span style={{ fontSize: "13px", fontWeight: 700, color: col.color, letterSpacing: "0.5px" }}>
                      {col.label.toUpperCase()}
                    </span>
                  </div>
                  <span style={{
                    fontSize: "11px",
                    fontFamily: "var(--font-mono)",
                    padding: "2px 8px",
                    background: "var(--bg-secondary)",
                    borderRadius: "20px",
                    color: "var(--text-dim)",
                  }}>
                    {colTasks.length}
                  </span>
                </div>

                {/* Tasks */}
                <div style={{ padding: "10px", display: "flex", flexDirection: "column", gap: "8px", minHeight: "120px" }}>
                  {colTasks.length === 0 ? (
                    <div style={{
                      padding: "24px",
                      textAlign: "center",
                      color: "var(--text-dim)",
                      fontSize: "12px",
                      fontFamily: "var(--font-mono)",
                      border: "1px dashed var(--border)",
                      borderRadius: "var(--radius)",
                    }}>
                      empty
                    </div>
                  ) : colTasks.map(task => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onStatusChange={changeStatus}
                      onDelete={deleteTask}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}