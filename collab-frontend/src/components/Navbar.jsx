import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: "⬡" },
  { to: "/tasks", label: "Tasks", icon: "◈" },
  { to: "/incidents", label: "Incidents", icon: "⚠" },
  { to: "/chat", label: "Chat", icon: "◎" },
];

const styles = {
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "220px",
    height: "100vh",
    background: "var(--bg-secondary)",
    borderRight: "1px solid var(--border)",
    display: "flex",
    flexDirection: "column",
    padding: "0",
    zIndex: 100,
  },
  logo: {
    padding: "28px 24px 20px",
    borderBottom: "1px solid var(--border)",
    marginBottom: "8px",
  },
  logoText: {
    fontSize: "18px",
    fontWeight: 800,
    letterSpacing: "-0.5px",
    color: "var(--text-primary)",
  },
  logoAccent: { color: "var(--accent)" },
  tagline: {
    fontSize: "11px",
    color: "var(--text-dim)",
    fontFamily: "var(--font-mono)",
    marginTop: "2px",
    letterSpacing: "0.5px",
  },
  navList: { listStyle: "none", flex: 1, padding: "8px 12px" },
  navItem: { marginBottom: "2px" },
  navLinkBase: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 14px",
    borderRadius: "var(--radius)",
    fontSize: "14px",
    fontWeight: 600,
    color: "var(--text-secondary)",
    transition: "all 0.2s",
    cursor: "pointer",
    border: "1px solid transparent",
    textDecoration: "none",
  },
  icon: {
    fontSize: "16px",
    width: "20px",
    textAlign: "center",
    fontStyle: "normal",
  },
  user: {
    padding: "16px 20px",
    borderTop: "1px solid var(--border)",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  avatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "var(--accent-dim)",
    border: "1px solid var(--accent)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px",
    fontWeight: 700,
    color: "var(--accent)",
    flexShrink: 0,
  },
  userName: { fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" },
  userRole: { fontSize: "11px", color: "var(--text-dim)", fontFamily: "var(--font-mono)" },
  logoutBtn: {
    marginLeft: "auto",
    background: "none",
    border: "none",
    color: "var(--text-dim)",
    fontSize: "16px",
    cursor: "pointer",
    padding: "4px",
    borderRadius: "4px",
    transition: "color 0.2s",
  },
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = user?.name
    ? user.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <div style={styles.logoText}>
          collab<span style={styles.logoAccent}>.</span>io
        </div>
        <div style={styles.tagline}>MICROSERVICE PLATFORM</div>
      </div>

      <ul style={styles.navList}>
        {NAV_ITEMS.map(({ to, label, icon }) => (
          <li key={to} style={styles.navItem}>
            <NavLink
              to={to}
              style={({ isActive }) => ({
                ...styles.navLinkBase,
                ...(isActive
                  ? {
                      background: "var(--accent-dim)",
                      color: "var(--accent)",
                      border: "1px solid rgba(124,92,252,0.25)",
                    }
                  : hovered === to
                  ? { background: "var(--bg-hover)", color: "var(--text-primary)" }
                  : {}),
              })}
              onMouseEnter={() => setHovered(to)}
              onMouseLeave={() => setHovered(null)}
            >
              <i style={styles.icon}>{icon}</i>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div style={styles.user}>
        <div style={styles.avatar}>{initials}</div>
        <div>
          <div style={styles.userName}>{user?.name || "User"}</div>
          <div style={styles.userRole}>{user?.role || "member"}</div>
        </div>
        <button
          style={styles.logoutBtn}
          onClick={handleLogout}
          title="Logout"
          onMouseEnter={e => (e.currentTarget.style.color = "var(--red)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-dim)")}
        >
          ⏻
        </button>
      </div>
    </nav>
  );
}