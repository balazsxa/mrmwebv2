import React from "react";
import { CheckCircle, MessageCircle, ArrowRight } from "lucide-react";

export const CommunitySection = ({ config }) => {
  return (
    <section id="community" style={{ padding: "96px 0", position: "relative" }}>
      <div className="section-divider" style={{ marginBottom: "96px" }} />

      <div className="section-container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }} className="community-grid">
          {/* Left */}
          <div className="fade-in-up">
            <span
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "var(--brand-primary)",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
              }}
            >
              Community
            </span>
            <h2
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "var(--text-white)",
                textTransform: "uppercase",
                marginTop: "8px",
                marginBottom: "20px",
                letterSpacing: "-0.02em",
                lineHeight: 0.95,
              }}
            >
              Join The
              <br />
              <span className="neon-text">Warzone</span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.95rem",
                fontWeight: 400,
                color: "var(--text-secondary)",
                lineHeight: 1.6,
                marginBottom: "32px",
                maxWidth: "460px",
              }}
            >
              {config.communityDescription}
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href={config.discordInviteUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle size={16} />
                Join Discord
              </a>
              <a href={config.cfxConnectUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Connect Now
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="fade-in-up">
            <div className="glass-panel" style={{ padding: "28px" }}>
              <h3
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "var(--text-white)",
                  marginBottom: "20px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Why Moonrise
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {config.communityBullets.map((bullet, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      background: "rgba(0, 255, 65, 0.03)",
                      border: "1px solid rgba(0, 255, 65, 0.06)",
                      transition: "border-color 0.3s ease, background 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(0, 255, 65, 0.15)";
                      e.currentTarget.style.background = "rgba(0, 255, 65, 0.06)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(0, 255, 65, 0.06)";
                      e.currentTarget.style.background = "rgba(0, 255, 65, 0.03)";
                    }}
                  >
                    <CheckCircle size={16} style={{ color: "var(--brand-primary)", flexShrink: 0, marginTop: "1px", opacity: 0.8 }} />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", fontWeight: 500, color: "var(--text-white)", lineHeight: 1.4 }}>
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .community-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
};
