import React, { useState, useEffect } from "react";
import { Wifi, WifiOff, Users, Clock, Server } from "lucide-react";

// TODO: StatusProvider - Replace with actual CFX API integration
// fetch(`https://servers-frontend.fivem.net/api/servers/single/${serverId}`)
const StatusProvider = {
  fetchStatus: async () => {
    // TODO: Replace with real API call
    return null;
  },
};

export const ServerStatus = ({ config }) => {
  const [status, setStatus] = useState(config.serverStatus);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleString());

  useEffect(() => {
    const fetchData = async () => {
      const liveStatus = await StatusProvider.fetchStatus();
      if (liveStatus) setStatus(liveStatus);
      setLastUpdated(new Date().toLocaleString());
    };
    fetchData();
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, []);

  const playerPercentage = (status.players / status.maxPlayers) * 100;

  return (
    <section id="status" style={{ padding: "96px 0", position: "relative" }}>
      <div className="section-divider" style={{ marginBottom: "96px" }} />

      <div className="section-container">
        <div className="fade-in-up" style={{ textAlign: "center", marginBottom: "48px" }}>
          <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "var(--brand-primary)", textTransform: "uppercase", letterSpacing: "0.2em" }}>
            Live Status
          </span>
          <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(2.2rem, 4vw, 3.5rem)", color: "var(--text-white)", textTransform: "uppercase", marginTop: "8px", letterSpacing: "-0.02em" }}>
            Server Status
          </h2>
        </div>

        <div className="fade-in-up glass-panel" style={{ maxWidth: "600px", margin: "0 auto", padding: "32px" }}>
          {/* Online/Offline */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {status.online ? (
                <div style={{ position: "relative" }}>
                  <Wifi size={18} style={{ color: "var(--brand-primary)" }} />
                  <div style={{ position: "absolute", top: "-2px", right: "-2px", width: "6px", height: "6px", borderRadius: "50%", background: "var(--brand-primary)", animation: "pulse-glow 2s infinite" }} />
                </div>
              ) : (
                <WifiOff size={18} style={{ color: "var(--danger)" }} />
              )}
              <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "1rem", color: status.online ? "var(--brand-primary)" : "var(--danger)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                {status.online ? "Online" : "Offline"}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "4px 12px", borderRadius: "10rem", border: "1px solid var(--glass-border)", background: "rgba(0,255,65,0.04)" }}>
              <Server size={12} style={{ color: "var(--text-secondary)" }} />
              <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>FiveM</span>
            </div>
          </div>

          {/* Server name */}
          <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--text-white)", marginBottom: "24px", textTransform: "uppercase" }}>{status.serverName}</p>

          {/* Players */}
          <div style={{ marginBottom: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Users size={14} style={{ color: "var(--text-secondary)" }} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 500, color: "var(--text-secondary)" }}>Players</span>
              </div>
              <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "1.3rem", fontWeight: 700, color: "var(--text-white)" }}>
                {status.players}
                <span style={{ color: "var(--text-secondary)", fontWeight: 500, fontSize: "0.9rem" }}> / {status.maxPlayers}</span>
              </span>
            </div>
            <div className="stat-bar" style={{ height: "6px" }}>
              <div className="stat-bar-fill" style={{ width: `${playerPercentage}%` }} />
            </div>
          </div>

          {/* Last updated */}
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "20px", paddingTop: "16px", borderTop: "1px solid rgba(0,255,65,0.06)" }}>
            <Clock size={12} style={{ color: "var(--text-muted)" }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", fontWeight: 400, color: "var(--text-muted)" }}>Last updated: {lastUpdated}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
