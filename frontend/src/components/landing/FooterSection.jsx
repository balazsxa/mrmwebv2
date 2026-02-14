import React from "react";
import { ExternalLink } from "lucide-react";

export const FooterSection = ({ config }) => (
  <footer style={{ position: "relative", zIndex: 1, borderTop: "1px solid rgba(0,255,65,0.1)", padding: "64px 0 32px", marginTop: "48px", background: "rgba(10,15,10,0.95)" }}>
    <div className="section-container">
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "40px", marginBottom: "48px" }} className="footer-grid">
        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
            <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "1.2rem", textTransform: "uppercase" }}>
              <span className="neon-text">MOONRISE</span>{" "}
              <span style={{ color: "var(--text-white)" }}>MILITARY</span>
            </span>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", fontWeight: 400, color: "var(--text-secondary)", lineHeight: 1.5, maxWidth: "300px", marginBottom: "20px" }}>
            {config.tagline}
          </p>
          <div style={{ display: "flex", gap: "10px" }}>
            <a href={config.cfxConnectUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "0.5em 1.5em", fontSize: "0.75rem", minHeight: "36px" }}>
              Connect
            </a>
            <a href={config.discordInviteUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: "0.5em 1.5em", fontSize: "0.75rem", minHeight: "36px" }}>
              Discord
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.8rem", color: "var(--text-white)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "16px" }}>Quick Links</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {config.footer.quickLinks.map((link, idx) => (
              <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", fontWeight: 400, color: "var(--text-secondary)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "5px", transition: "color 0.3s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--brand-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              >
                {link.label} <ExternalLink size={11} />
              </a>
            ))}
          </div>
        </div>

        {/* Socials */}
        <div>
          <h4 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.8rem", color: "var(--text-white)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "16px" }}>Follow Us</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {config.footer.socials.map((s, idx) => (
              <a key={idx} href={s.url} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", fontWeight: 400, color: "var(--text-secondary)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "5px", transition: "color 0.3s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--brand-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              >
                {s.platform} <ExternalLink size={11} />
              </a>
            ))}
          </div>
        </div>

        {/* Sections */}
        <div>
          <h4 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.8rem", color: "var(--text-white)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "16px" }}>Sections</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {["Status", "Game Modes", "Features", "Arsenal", "Team", "Roadmap", "FAQ"].map((s, idx) => (
              <button key={idx} onClick={() => document.querySelector(`#${s.toLowerCase().replace(/ /g, "")}`  )?.scrollIntoView({ behavior: "smooth" })}
                style={{ background: "none", border: "none", padding: 0, fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", fontWeight: 400, color: "var(--text-secondary)", cursor: "pointer", textAlign: "left", transition: "color 0.3s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--brand-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ borderTop: "1px solid rgba(0,255,65,0.06)", paddingTop: "24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", fontWeight: 400, color: "var(--text-muted)" }}>{config.footer.copyright}</span>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", fontWeight: 400, color: "var(--text-muted)" }}>Powered by FiveM</span>
      </div>
    </div>

    <style>{`
      @media (max-width: 767px) {
        .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
      }
      @media (max-width: 480px) {
        .footer-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>
  </footer>
);
