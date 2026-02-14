import React from "react";

export const ArsenalSection = ({ config }) => {
  return (
    <section
      id="arsenal"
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
            Weapons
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
            Arsenal
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.9rem",
              fontWeight: 400,
              color: "var(--text-secondary)",
              marginTop: "12px",
              maxWidth: "500px",
              margin: "12px auto 0",
            }}
          >
            50+ custom weapons. Each balanced for competitive play.
          </p>
        </div>

        <div
          className="fade-in-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }}
        >
          {config.arsenal.map((weapon, idx) => (
            <div
              key={idx}
              className="glass-panel-hover"
              style={{ padding: "28px 24px" }}
            >
              {/* Weapon type */}
              <div
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  color: "var(--brand-primary)",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  marginBottom: "6px",
                  opacity: 0.7,
                }}
              >
                {weapon.type}
              </div>

              {/* Weapon name */}
              <h3
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.2rem",
                  color: "var(--text-white)",
                  marginBottom: "20px",
                  textTransform: "uppercase",
                }}
              >
                {weapon.name}
              </h3>

              {/* Stat bars */}
              {[
                { label: "Damage", value: weapon.damage },
                { label: "Range", value: weapon.range },
                { label: "Fire Rate", value: weapon.firerate },
              ].map((stat, sIdx) => (
                <div key={sIdx} style={{ marginBottom: sIdx < 2 ? "12px" : 0 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "5px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.7rem",
                        fontWeight: 500,
                        color: "var(--text-secondary)",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {stat.label}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "var(--text-white)",
                      }}
                    >
                      {stat.value}
                    </span>
                  </div>
                  <div className="stat-bar">
                    <div
                      className="stat-bar-fill"
                      style={{ width: `${stat.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 991px) {
          #arsenal .fade-in-up:last-child > div {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          #arsenal .fade-in-up:last-child > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
