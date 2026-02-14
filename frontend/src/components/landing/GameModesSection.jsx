import React from "react";
import {
  Users,
  Crosshair,
  Bomb,
  Map,
  Crown,
  Swords,
} from "lucide-react";

const iconMap = { Users, Crosshair, Bomb, Map, Crown, Swords };

export const GameModesSection = ({ config }) => {
  return (
    <section
      id="gamemodes"
      style={{
        padding: "96px 0",
        position: "relative",
      }}
    >
      <div className="section-divider" style={{ marginBottom: "96px" }} />

      <div className="section-container">
        <div className="fade-in-up" style={{ textAlign: "center", marginBottom: "56px" }}>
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
            Combat Zones
          </span>
          <h2
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              color: "var(--text-white)",
              textTransform: "uppercase",
              marginTop: "8px",
              letterSpacing: "-0.02em",
            }}
          >
            Game Modes
          </h2>
        </div>

        <div
          className="fade-in-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }}
        >
          {config.gameModes.map((mode, idx) => {
            const Icon = iconMap[mode.icon] || Crosshair;
            return (
              <div
                key={idx}
                className="glass-panel-hover"
                style={{
                  padding: "32px 28px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Top row: icon + player count */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "10px",
                      background: "rgba(0, 255, 65, 0.08)",
                      border: "1px solid rgba(0, 255, 65, 0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={20} style={{ color: "var(--brand-primary)" }} />
                  </div>
                  <span
                    style={{
                      fontFamily: "'Rajdhani', sans-serif",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      color: "var(--text-secondary)",
                      padding: "4px 12px",
                      borderRadius: "10rem",
                      border: "1px solid var(--glass-border)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {mode.players}
                  </span>
                </div>

                {/* Short title tag */}
                <div
                  style={{
                    display: "inline-block",
                    fontFamily: "'Rajdhani', sans-serif",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    color: "var(--brand-primary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    marginBottom: "8px",
                    opacity: 0.7,
                  }}
                >
                  {mode.shortTitle}
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.2rem",
                    color: "var(--text-white)",
                    marginBottom: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {mode.title}
                </h3>

                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.82rem",
                    fontWeight: 400,
                    color: "var(--text-secondary)",
                    lineHeight: 1.5,
                  }}
                >
                  {mode.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 991px) {
          #gamemodes .fade-in-up:last-child > div {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          #gamemodes .fade-in-up:last-child > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
