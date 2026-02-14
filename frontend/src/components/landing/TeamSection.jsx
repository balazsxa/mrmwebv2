import React from "react";
import { ExternalLink, Crown, Code } from "lucide-react";

const TeamCard = ({ member, isOwner }) => (
  <div
    className="glass-panel neon-border-hover"
    style={{ padding: "28px", position: "relative" }}
  >
    {/* Badge */}
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "5px 14px",
        borderRadius: "10rem",
        border: `1px solid ${isOwner ? "var(--brand-primary)" : "rgba(0, 255, 65, 0.2)"}`,
        background: isOwner ? "rgba(0, 255, 65, 0.1)" : "rgba(0, 255, 65, 0.04)",
        marginBottom: "18px",
      }}
    >
      {isOwner ? <Crown size={12} style={{ color: "var(--brand-primary)" }} /> : <Code size={12} style={{ color: "var(--brand-primary)" }} />}
      <span
        style={{
          fontFamily: "'Rajdhani', sans-serif",
          fontSize: "0.7rem",
          fontWeight: 700,
          color: "var(--brand-primary)",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
        }}
      >
        {member.roleLabel}
      </span>
    </div>

    <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "var(--text-white)", marginBottom: "8px", textTransform: "uppercase" }}>
      {member.name}
    </h3>
    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", fontWeight: 400, color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: "18px" }}>
      {member.description}
    </p>
    <a
      href={member.discordProfileUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", fontWeight: 600, color: "var(--brand-primary)", textDecoration: "none", transition: "opacity 0.3s ease" }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
    >
      Discord <ExternalLink size={12} />
    </a>
  </div>
);

export const TeamSection = ({ config }) => (
  <section id="team" style={{ padding: "96px 0", position: "relative" }}>
    <div className="section-divider" style={{ marginBottom: "96px" }} />
    <div className="section-container">
      <div className="fade-in-up" style={{ textAlign: "center", marginBottom: "48px" }}>
        <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "var(--brand-primary)", textTransform: "uppercase", letterSpacing: "0.2em" }}>The Team</span>
        <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(2.2rem, 4vw, 3.5rem)", color: "var(--text-white)", textTransform: "uppercase", marginTop: "8px", letterSpacing: "-0.02em" }}>Leadership</h2>
      </div>

      {/* Owners */}
      <div className="fade-in-up" style={{ marginBottom: "40px" }}>
        <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.85rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "16px" }}>Founders</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
          {config.owners.map((o, i) => <TeamCard key={i} member={o} isOwner />)}
        </div>
      </div>

      {/* Developers */}
      <div className="fade-in-up">
        <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.85rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "16px" }}>Developers</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
          {config.developers.map((d, i) => <TeamCard key={i} member={d} isOwner={false} />)}
        </div>
      </div>
    </div>
  </section>
);
