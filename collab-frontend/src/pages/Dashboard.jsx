import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { taskAPI, incidentAPI } from "../services/api";

const StatCard = ({ label, value, color, sub, onClick }) => (
  <div
    onClick={onClick}
    style={{
      background: "var(--bg-card)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: "24px",
      cursor: onClick ? "pointer" : "default",
      transition: "border-color 0.2s, transform 0.2s",
      position: "relative",
      overflow: "hidden",
    }}
    onMouseEnter={e => { if (onClick) { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = "translateY(-2px)"; } }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; }}
  >
    <div style={{ position: "absolute", top: "-20px", right: "-20px", width: "80px", height: "80px", borderRadius: "50%", background: `radial-gradient(circle, ${color}20 0%, transparent 70%)` }} />
    <div style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: "1px", marginBottom: "10px" }}>{label}</div>
    <div style={{ fontSize: "42px", fontWeight: 800, color, lineHeight: 1, marginBottom: "6px" }}>{value}</div>
    {sub && <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{sub}</div>}
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [t, i] = await Promise.all([taskAPI.getAll(), incidentAPI.getAll()]);
        setTasks(t.data || []);
        setIncidents(i.data || []);
      } catch {
        // Show zeros if API not ready
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const todo = tasks.filter(t => t.status === "todo").length;
  const inProgress = tasks.filter(t => t.status === "in-progress").length;
  const done = tasks.filter(t => t.status === "done").length;
  const openIncidents = incidents.filter(i => i.status === "open" || i.status === "investigating").length;

  const recentTasks = tasks.slice(0, 4);
  const recentIncidents = incidents.slice(0, 3);

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="page-enter" style={{ padding: "32px 36px", maxWidth: "1100px" }}>
      {/* Header */}
      <div style={{ marginBottom: "36px" }}>
        <div style={{ fontSize: "13px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: "1px", marginBottom: "6px" }}>
          {greeting.toUpperCase()},
        </div>
        <h1 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.2 }}>
          {user?.name?.split(" ")[0] || "User"}
          <span style={{ color: "var(--accent)" }}>.</span>
        </h1>
        <div style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "6px" }}>
          <span style={{
            display: "inline-block",
            padding: "3px 10px",
            background: "var(--accent-dim)",
            border: "1px solid rgba(124,92,252,0.25)",
            borderRadius: "20px",
            fontSize: "12px",
            color: "var(--accent)",
            fontFamily: "var(--font-mono)",
            fontWeight: 500,
          }}>
            {user?.role} · {user?.team}
          </span>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "32px" }}>
        <StatCard label="OPEN TASKS" value={todo} color="var(--cyan)" sub="Waiting to start" onClick={() => navigate("/tasks")} />
        <StatCard label="IN PROGRESS" value={inProgress} color="var(--accent)" sub="Currently active" onClick={() => navigate("/tasks")} />
        <StatCard label="COMPLETED" value={done} color="var(--green)" sub="This sprint" onClick={() => navigate("/tasks")} />
        <StatCard label="INCIDENTS" value={openIncidents} color="var(--red)" sub="Open & investigating" onClick={() => navigate("/incidents")} />
      </div>

      {/* Two-column content */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {/* Recent Tasks */}
        <div style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
        }}>
          <div style={{
            padding: "18px 20px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <div style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px" }}>RECENT TASKS</div>
            <button
              onClick={() => navigate("/tasks")}
              style={{ background: "none", border: "none", color: "var(--accent)", fontSize: "12px", cursor: "pointer", fontFamily: "var(--font-mono)" }}
            >
              VIEW ALL →
            </button>
          </div>
          <div style={{ padding: "8px" }}>
            {loading ? (
              <div style={{ padding: "20px", textAlign: "center" }}><span className="spinner" /></div>
            ) : recentTasks.length === 0 ? (
              <div style={{ padding: "24px", textAlign: "center", color: "var(--text-dim)", fontSize: "13px" }}>No tasks yet</div>
            ) : recentTasks.map(task => (
              <div key={task._id} style={{
                padding: "12px 14px",
                borderRadius: "var(--radius)",
                marginBottom: "2px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                transition: "background 0.15s",
              }}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-hover)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <div style={{
                  width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0,
                  background: task.priority === "high" ? "var(--red)" : task.priority === "medium" ? "var(--yellow)" : "var(--green)",
                }} />
                <div style={{ flex: 1, fontSize: "13px", color: "var(--text-primary)" }}>{task.title}</div>
                <div style={{
                  fontSize: "11px", fontFamily: "var(--font-mono)",
                  color: task.status === "done" ? "var(--green)" : task.status === "in-progress" ? "var(--cyan)" : "var(--text-dim)",
                }}>
                  {task.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Incidents */}
        <div style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
        }}>
          <div style={{
            padding: "18px 20px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <div style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px" }}>RECENT INCIDENTS</div>
            <button
              onClick={() => navigate("/incidents")}
              style={{ background: "none", border: "none", color: "var(--accent)", fontSize: "12px", cursor: "pointer", fontFamily: "var(--font-mono)" }}
            >
              VIEW ALL →
            </button>
          </div>
          <div style={{ padding: "8px" }}>
            {loading ? (
              <div style={{ padding: "20px", textAlign: "center" }}><span className="spinner" /></div>
            ) : recentIncidents.length === 0 ? (
              <div style={{ padding: "24px", textAlign: "center", color: "var(--text-dim)", fontSize: "13px" }}>No incidents reported</div>
            ) : recentIncidents.map(inc => (
              <div key={inc._id} style={{
                padding: "12px 14px",
                borderRadius: "var(--radius)",
                marginBottom: "2px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                transition: "background 0.15s",
              }}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-hover)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <div style={{
                  width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0,
                  background: inc.priority === "high" ? "var(--red)" : inc.priority === "medium" ? "var(--yellow)" : "var(--green)",
                }} />
                <div style={{ flex: 1, fontSize: "13px", color: "var(--text-primary)" }}>{inc.title}</div>
                <div style={{
                  fontSize: "11px", padding: "2px 8px", borderRadius: "20px", fontFamily: "var(--font-mono)",
                  background: inc.status === "open" ? "var(--red-dim)" : inc.status === "resolved" ? "var(--green-dim)" : "var(--yellow-dim)",
                  color: inc.status === "open" ? "var(--red)" : inc.status === "resolved" ? "var(--green)" : "var(--yellow)",
                }}>
                  {inc.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Architecture diagram */}
      <div style={{
        marginTop: "20px",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "20px 24px",
      }}>
        <div style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: "1px", marginBottom: "14px" }}>
          SYSTEM ARCHITECTURE
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0", fontFamily: "var(--font-mono)", fontSize: "12px", flexWrap: "wrap" }}>
          {[
            { label: "React UI", port: ":3000", color: "var(--cyan)" },
            { label: "API Gateway", port: ":5000", color: "var(--accent)" },
            { label: "Auth Service", port: ":5001", color: "var(--green)" },
            { label: "Task Service", port: ":5002", color: "var(--yellow)" },
            { label: "Chat Service", port: ":5003", color: "var(--red)" },
          ].map((svc, i) => (
            <React.Fragment key={svc.label}>
              <div style={{
                padding: "8px 14px",
                borderRadius: "var(--radius)",
                border: `1px solid ${svc.color}40`,
                background: `${svc.color}10`,
                color: svc.color,
                textAlign: "center",
              }}>
                <div style={{ fontWeight: 600 }}>{svc.label}</div>
                <div style={{ opacity: 0.6, fontSize: "11px" }}>{svc.port}</div>
              </div>
              {i < 4 && <div style={{ padding: "0 6px", color: "var(--border-light)" }}>→</div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}