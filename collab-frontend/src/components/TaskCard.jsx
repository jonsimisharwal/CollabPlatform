import React, { useState } from "react";

const PRIORITY_CONFIG = {
  high:   { color: "var(--red)",    bg: "var(--red-dim)",    label: "HIGH" },
  medium: { color: "var(--yellow)", bg: "var(--yellow-dim)", label: "MED" },
  low:    { color: "var(--green)",  bg: "var(--green-dim)",  label: "LOW" },
};

const STATUS_CONFIG = {
  todo:        { color: "var(--text-dim)",       label: "Todo" },
  "in-progress":{ color: "var(--cyan)",          label: "In Progress" },
  done:        { color: "var(--green)",           label: "Done" },
};

export default function TaskCard({ task, onStatusChange, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const status = STATUS_CONFIG[task.status] || STATUS_CONFIG.todo;

  const daysLeft = task.deadline
    ? Math.ceil((new Date(task.deadline) - new Date()) / 86400000)
    : null;

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "16px",
        transition: "border-color 0.2s, transform 0.2s",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "var(--border-light)";
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Priority stripe */}
      <div style={{
        position: "absolute",
        top: 0, left: 0,
        width: "3px",
        height: "100%",
        background: priority.color,
        borderRadius: "var(--radius) 0 0 var(--radius)",
      }} />

      <div style={{ paddingLeft: "8px" }}>
        {/* Header row */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "10px" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.4 }}>
              {task.title}
            </div>
            {task.assignedTo && (
              <div style={{
                fontSize: "11px",
                color: "var(--text-dim)",
                fontFamily: "var(--font-mono)",
                marginTop: "3px",
              }}>
                → {task.assignedTo}
              </div>
            )}
          </div>

          <span style={{
            fontSize: "10px",
            fontWeight: 700,
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.5px",
            padding: "3px 7px",
            borderRadius: "4px",
            background: priority.bg,
            color: priority.color,
            flexShrink: 0,
          }}>
            {priority.label}
          </span>
        </div>

        {/* Footer row */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          {/* Status selector */}
          <select
            value={task.status}
            onChange={e => {
              e.stopPropagation();
              onStatusChange && onStatusChange(task._id, e.target.value);
            }}
            onClick={e => e.stopPropagation()}
            style={{
              fontSize: "11px",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              padding: "4px 8px",
              borderRadius: "6px",
              border: "1px solid var(--border)",
              background: "var(--bg-secondary)",
              color: status.color,
              cursor: "pointer",
              outline: "none",
            }}
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>

          {daysLeft !== null && (
            <span style={{
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              color: daysLeft < 0 ? "var(--red)" : daysLeft <= 3 ? "var(--yellow)" : "var(--text-dim)",
            }}>
              {daysLeft < 0 ? `${Math.abs(daysLeft)}d overdue` : daysLeft === 0 ? "due today" : `${daysLeft}d left`}
            </span>
          )}

          <div style={{ marginLeft: "auto", display: "flex", gap: "6px" }}>
            {onDelete && (
              <button
                onClick={e => { e.stopPropagation(); onDelete(task._id); }}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--text-dim)",
                  fontSize: "13px",
                  cursor: "pointer",
                  padding: "2px 4px",
                  borderRadius: "4px",
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--red)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--text-dim)")}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Expanded details */}
        {expanded && task.description && (
          <div style={{
            marginTop: "12px",
            paddingTop: "12px",
            borderTop: "1px solid var(--border)",
            fontSize: "13px",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}>
            {task.description}
          </div>
        )}
      </div>
    </div>
  );
}