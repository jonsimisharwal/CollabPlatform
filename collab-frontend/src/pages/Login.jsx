import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const { login, register, loading } = useAuth();
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    console.log("Submit clicked, mode:", mode);  // ← add karo
    console.log("Form data:", form); 
    const action = mode === "login" ? login : register;
    const res = await action(form);
      console.log("Response:", res);  
    if (res.success) navigate("/dashboard");
    else setErr(res.message);
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    color: "var(--text-primary)",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s",
    fontFamily: "var(--font-display)",
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--bg-primary)",
      padding: "20px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.03,
        backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      {/* Glow blob */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        transform: "translate(-50%, -60%)",
        width: "600px", height: "600px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,92,252,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ width: "100%", maxWidth: "420px", position: "relative", animation: "fadeSlide 0.4s ease" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-1px", marginBottom: "6px" }}>
            collab<span style={{ color: "var(--accent)" }}>.</span>io
          </div>
          <div style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: "2px" }}>
            MICROSERVICE COLLABORATION PLATFORM
          </div>
        </div>

        {/* Card */}
        <div style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: "32px",
          boxShadow: "var(--shadow)",
        }}>
          {/* Tab toggle */}
          <div style={{
            display: "flex",
            background: "var(--bg-secondary)",
            borderRadius: "var(--radius)",
            padding: "3px",
            marginBottom: "28px",
          }}>
            {["login", "register"].map(m => (
              <button
                key={m}
                onClick={() => { setMode(m); setErr(""); }}
                style={{
                  flex: 1,
                  padding: "8px",
                  borderRadius: "7px",
                  border: "none",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.3px",
                  transition: "all 0.2s",
                  background: mode === m ? "var(--accent)" : "transparent",
                  color: mode === m ? "#fff" : "var(--text-secondary)",
                  cursor: "pointer",
                  textTransform: "capitalize",
                }}
              >
                {m}
              </button>
            ))}
          </div>

          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {mode === "register" && (
              <div>
                <label style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: "0.5px", display: "block", marginBottom: "6px" }}>
                  FULL NAME
                </label>
                <input
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handle}
                  required
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "var(--accent)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
            )}

            <div>
              <label style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: "0.5px", display: "block", marginBottom: "6px" }}>
                EMAIL
              </label>
              <input
                name="email"
                type="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={handle}
                required
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = "var(--accent)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            <div>
              <label style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: "0.5px", display: "block", marginBottom: "6px" }}>
                PASSWORD
              </label>
              <input
                name="password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handle}
                required
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = "var(--accent)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            
            {err && (
              <div style={{
                padding: "10px 14px",
                background: "var(--red-dim)",
                border: "1px solid rgba(255,77,106,0.3)",
                borderRadius: "var(--radius)",
                color: "var(--red)",
                fontSize: "13px",
              }}>
                {err}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "13px",
                background: loading ? "var(--border)" : "var(--accent)",
                border: "none",
                borderRadius: "var(--radius)",
                color: "#fff",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.5px",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                marginTop: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.filter = "brightness(1.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.filter = "none"; }}
            >
              {loading && <span className="spinner" style={{ width: "16px", height: "16px" }} />}
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>
        </div>

        <div style={{
          textAlign: "center",
          marginTop: "20px",
          fontSize: "12px",
          color: "var(--text-dim)",
          fontFamily: "var(--font-mono)",
        }}>
          API GATEWAY → localhost:5000
        </div>
      </div>
    </div>
  );
}