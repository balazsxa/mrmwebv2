import React from "react";
import { ChevronRight, Circle } from "lucide-react";

export const RoadmapSection = ({ config }) => (
  <section id="roadmap" style={{ padding: "96px 0", position: "relative" }}>
    <div className="section-divider" style={{ marginBottom: "96px" }} />
    <div className="section-container">
      <div className="fade-in-up" style={{ textAlign: "center", marginBottom: "56px" }}>
        <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "var(--brand-primary)", textTransform: "uppercase", letterSpacing: "0.2em" }}>What's Next</span>
        <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(2.2rem, 4vw, 3.5rem)", color: "var(--text-white)", textTransform: "uppercase", marginTop: "8px", letterSpacing: "-0.02em" }}>Roadmap</h2>
      </div>

      <div className="fade-in-up" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", position: "relative" }}>
        {/* Connection line */}
        <div className="roadmap-line" style={{ position: "absolute", top: "28px", left: "12%", right: "12%", height: "2px", background: "linear-gradient(90deg, var(--brand-primary), rgba(0,255,65,0.2), rgba(0,255,65,0.05))", zIndex: 0, opacity: 0.4 }} />

        {config.roadmap.map((q, idx) => (
          <div key={idx} className="glass-panel-hover" style={{ padding: "28px 24px", position: "relative", zIndex: 1 }}>
            {/* Dot */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
              <Circle
                size={10}
                fill={q.status === "current" ? "var(--brand-primary)" : "transparent"}
                style={{
                  color: q.status === "current" ? "var(--brand-primary)" : "var(--text-muted)",
                  filter: q.status === "current" ? "drop-shadow(0 0 6px rgba(0,255,65,0.5))" : "none",
                }}
              />
              <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.65rem", fontWeight: 600, color: q.status === "current" ? "var(--brand-primary)" : "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                {q.status === "current" ? "In Progress" : q.status === "upcoming" ? "Next Up" : "Planned"}
              </span>
            </div>

            <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "1.2rem", color: q.status === "current" ? "var(--brand-primary)" : "var(--text-white)", marginBottom: "16px", textTransform: "uppercase" }}>
              {q.title}
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {q.items.map((item, iIdx) => (
                <div key={iIdx} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                  <ChevronRight size={13} style={{ color: "var(--brand-primary)", flexShrink: 0, marginTop: "3px", opacity: 0.6 }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", fontWeight: 400, color: "var(--text-secondary)", lineHeight: 1.4 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>

    <style>{`
      @media (max-width: 991px) {
        #roadmap .fade-in-up:last-child > div:not([class]) { display: none; }
        #roadmap .fade-in-up:last-child { grid-template-columns: repeat(2, 1fr) !important; }
      }
      @media (max-width: 600px) {
        #roadmap .fade-in-up:last-child { grid-template-columns: 1fr !important; }
      }
    `}</style>
  </section>
);
