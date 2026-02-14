import React from "react";
import {
  Users,
  Crosshair,
  Swords,
  TrendingUp,
  Shield,
  Zap,
} from "lucide-react";

const iconMap = { Users, Crosshair, Swords, TrendingUp, Shield, Zap };

export const StatsSection = ({ config }) => {
  return (
    <section
      id="stats"
      style={{
        padding: "80px 0",
        position: "relative",
        background: "var(--bg-section)",
      }}
    >
      <div className="section-container">
        <div
          className="fade-in-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: "1px",
            background: "var(--glass-border)",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          {config.stats.map((stat, idx) => {
            const Icon = iconMap[stat.icon] || Zap;
            return (
              <div
                key={idx}
                style={{
                  background: "var(--bg-card)",
                  padding: "32px 20px",
                  textAlign: "center",
                  transition: "background 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-card-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "var(--bg-card)")}
              >
                <Icon
                  size={20}
                  style={{
                    color: "var(--brand-primary)",
                    marginBottom: "12px",
                    opacity: 0.7,
                  }}
                />
                <div
                  style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.75rem",
                    color: "var(--text-white)",
                    lineHeight: 1,
                    marginBottom: "6px",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.7rem",
                    fontWeight: 500,
                    color: "var(--text-secondary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 991px) {
          #stats .fade-in-up > div {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          #stats .fade-in-up > div {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};
