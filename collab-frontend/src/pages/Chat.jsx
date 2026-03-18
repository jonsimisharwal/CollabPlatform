import React, { useEffect, useState, useRef } from "react";
import { chatAPI } from "../services/api";
import socket from "../services/socket";
import { useAuth } from "../context/AuthContext";

const CHANNELS = [
  { id: "general",     label: "#general",     color: "var(--accent)" },
  { id: "backend",     label: "#backend",     color: "var(--cyan)" },
  { id: "frontend",    label: "#frontend",    color: "var(--yellow)" },
  { id: "support",     label: "#support",     color: "var(--red)" },
  { id: "devops",      label: "#devops",      color: "var(--green)" },
];

export default function Chat() {
  const { user } = useAuth();
  const [channel, setChannel] = useState("general");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(socket.connected);
  const [typingUsers, setTypingUsers] = useState([]);
  const bottomRef = useRef(null);
  const typingTimeout = useRef(null);

  // Load history when channel changes
  useEffect(() => {
    setLoading(true);
    setMessages([]);
    chatAPI.getMessages(channel)
      .then(({ data }) => setMessages(data || []))
      .catch(() => setMessages([]))
      .finally(() => setLoading(false));
  }, [channel]);

  // Socket events
  useEffect(() => {
    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));
    socket.on("message", (msg) => {
      if (msg.channel === channel) {
        setMessages(prev => [...prev, msg]);
      }
    });
    socket.on("typing", ({ user: typingUser, channel: ch }) => {
      if (ch === channel && typingUser !== user?.name) {
        setTypingUsers(prev => prev.includes(typingUser) ? prev : [...prev, typingUser]);
        setTimeout(() => setTypingUsers(prev => prev.filter(u => u !== typingUser)), 3000);
      }
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("message");
      socket.off("typing");
    };
  }, [channel, user]);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleInput = (e) => {
    setInput(e.target.value);
    if (socket.connected) {
      socket.emit("typing", { user: user?.name, channel });
    }
    clearTimeout(typingTimeout.current);
  };

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const msg = {
      sender: user?.name || "Anonymous",
      channel,
      content: text,
      timestamp: new Date().toISOString(),
    };
    socket.emit("message", msg);
    setMessages(prev => [...prev, msg]);
    setInput("");
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const currentChannel = CHANNELS.find(c => c.id === channel);
  const myName = user?.name || "You";

  const formatTime = (ts) => {
    if (!ts) return "";
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // Group messages by sender (consecutive)
  const grouped = messages.reduce((acc, msg, i) => {
    const prev = messages[i - 1];
    const isMe = msg.sender === myName;
    const sameUser = prev?.sender === msg.sender;
    const timeDiff = prev ? new Date(msg.timestamp) - new Date(prev.timestamp) : Infinity;
    acc.push({ ...msg, isMe, grouped: sameUser && timeDiff < 60000 });
    return acc;
  }, []);

  return (
    <div style={{ display: "flex", height: "calc(100vh - 0px)", overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{
        width: "200px",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        background: "var(--bg-secondary)",
      }}>
        <div style={{ padding: "20px 16px 14px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: "1px", marginBottom: "2px" }}>CHAT SERVICE</div>
          <div style={{ fontSize: "11px", fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>:5003</div>
          <div style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "8px" }}>
            <div style={{
              width: "6px", height: "6px", borderRadius: "50%",
              background: connected ? "var(--green)" : "var(--red)",
              animation: connected ? "pulse-glow 2s infinite" : "none",
            }} />
            <span style={{ fontSize: "11px", color: connected ? "var(--green)" : "var(--red)", fontFamily: "var(--font-mono)" }}>
              {connected ? "connected" : "offline"}
            </span>
          </div>
        </div>

        <div style={{ padding: "10px 8px", flex: 1, overflowY: "auto" }}>
          <div style={{ fontSize: "10px", color: "var(--text-dim)", fontFamily: "var(--font-mono)", padding: "4px 8px 8px", letterSpacing: "1px" }}>
            CHANNELS
          </div>
          {CHANNELS.map(ch => (
            <button
              key={ch.id}
              onClick={() => setChannel(ch.id)}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "8px 12px",
                borderRadius: "var(--radius)",
                border: "none",
                background: channel === ch.id ? "var(--accent-dim)" : "transparent",
                color: channel === ch.id ? ch.color : "var(--text-secondary)",
                fontSize: "13px",
                fontWeight: channel === ch.id ? 600 : 400,
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
                transition: "all 0.15s",
                marginBottom: "1px",
              }}
              onMouseEnter={e => { if (channel !== ch.id) e.currentTarget.style.background = "var(--bg-hover)"; }}
              onMouseLeave={e => { if (channel !== ch.id) e.currentTarget.style.background = "transparent"; }}
            >
              {ch.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main chat */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{
          padding: "16px 24px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "var(--bg-card)",
          flexShrink: 0,
        }}>
          <div style={{ fontSize: "14px", fontWeight: 700, color: currentChannel?.color }}>{currentChannel?.label}</div>
          <div style={{ marginLeft: "auto", fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
            {messages.length} messages
          </div>
        </div>

        {/* Messages */}
        <div style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "2px",
        }}>
          {loading ? (
            <div style={{ display: "flex", justifyContent: "center", padding: "40px" }}>
              <span className="spinner" style={{ width: "24px", height: "24px" }} />
            </div>
          ) : grouped.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "var(--text-dim)",
              fontFamily: "var(--font-mono)",
              fontSize: "13px",
            }}>
              <div style={{ fontSize: "32px", marginBottom: "10px" }}>◎</div>
              No messages yet. Start the conversation!
            </div>
          ) : grouped.map((msg, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: "10px",
                paddingTop: msg.grouped ? "1px" : "12px",
                flexDirection: msg.isMe ? "row-reverse" : "row",
                alignItems: "flex-end",
              }}
            >
              {!msg.grouped && !msg.isMe && (
                <div style={{
                  width: "28px", height: "28px",
                  borderRadius: "50%",
                  background: "var(--accent-dim)",
                  border: "1px solid var(--accent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "var(--accent)",
                  flexShrink: 0,
                }}>
                  {msg.sender?.[0]?.toUpperCase() || "?"}
                </div>
              )}
              {(msg.grouped || msg.isMe) && !msg.isMe && <div style={{ width: "28px", flexShrink: 0 }} />}

              <div style={{ maxWidth: "70%", minWidth: 0 }}>
                {!msg.grouped && (
                  <div style={{
                    display: "flex",
                    gap: "8px",
                    alignItems: "baseline",
                    marginBottom: "4px",
                    flexDirection: msg.isMe ? "row-reverse" : "row",
                  }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: msg.isMe ? "var(--accent)" : "var(--text-secondary)" }}>
                      {msg.isMe ? "You" : msg.sender}
                    </span>
                    <span style={{ fontSize: "10px", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                )}
                <div style={{
                  padding: "8px 14px",
                  borderRadius: msg.grouped
                    ? (msg.isMe ? "12px 4px 4px 12px" : "4px 12px 12px 4px")
                    : (msg.isMe ? "12px 4px 4px 12px" : "4px 12px 12px 4px"),
                  background: msg.isMe ? "var(--accent-dim)" : "var(--bg-card)",
                  border: `1px solid ${msg.isMe ? "rgba(124,92,252,0.3)" : "var(--border)"}`,
                  fontSize: "13px",
                  lineHeight: 1.5,
                  color: "var(--text-primary)",
                  wordBreak: "break-word",
                }}>
                  {msg.content}
                </div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {typingUsers.length > 0 && (
            <div style={{ padding: "8px 0", fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
              {typingUsers.join(", ")} {typingUsers.length === 1 ? "is" : "are"} typing...
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{
          padding: "14px 24px",
          borderTop: "1px solid var(--border)",
          background: "var(--bg-card)",
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
            <textarea
              value={input}
              onChange={handleInput}
              onKeyDown={handleKey}
              placeholder={`Message ${currentChannel?.label}...`}
              rows={1}
              style={{
                flex: 1,
                padding: "10px 14px",
                background: "var(--bg-secondary)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                color: "var(--text-primary)",
                fontSize: "13px",
                outline: "none",
                resize: "none",
                fontFamily: "var(--font-display)",
                lineHeight: 1.5,
                transition: "border-color 0.2s",
                maxHeight: "120px",
              }}
              onFocus={e => (e.target.style.borderColor = "var(--accent)")}
              onBlur={e => (e.target.style.borderColor = "var(--border)")}
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              style={{
                padding: "10px 18px",
                background: input.trim() ? "var(--accent)" : "var(--bg-hover)",
                border: "none",
                borderRadius: "var(--radius)",
                color: input.trim() ? "#fff" : "var(--text-dim)",
                fontSize: "13px",
                fontWeight: 700,
                cursor: input.trim() ? "pointer" : "not-allowed",
                transition: "all 0.2s",
                flexShrink: 0,
              }}
            >
              Send ↑
            </button>
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-dim)", marginTop: "6px", fontFamily: "var(--font-mono)" }}>
            Enter to send · Shift+Enter for new line
          </div>
        </div>
      </div>
    </div>
  );
}