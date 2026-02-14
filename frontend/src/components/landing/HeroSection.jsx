import React from "react";
import { ChevronDown, Play } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1713643562362-ee02557b21b1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwzfHxkYXJrJTIwbWlsaXRhcnklMjB0YWN0aWNhbHxlbnwwfHx8fDE3NzExMDY5NDh8MA&ixlib=rb-4.1.0&q=85";

export const HeroSection = ({ config }) => {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        padding: "120px 0 80px",
      }}
    >
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img
          src={HERO_IMAGE}
          alt="Military tactical operations"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(10,15,10,0.92) 0%, rgba(10,15,10,0.65) 40%, rgba(10,15,10,0.88) 100%)",
          }}
        />
        {/* Green ambient glow bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            left: "5%",
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(0,255,65,0.06) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        {/* Scanline effect */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.015) 2px, rgba(0,255,65,0.015) 4px)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Content */}
      <div className="section-container" style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <div style={{ maxWidth: "750px" }}>
          {/* Badge */}
          <div
            className="fade-in-up"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              background: "rgba(0, 255, 65, 0.08)",
              border: "1px solid rgba(0, 255, 65, 0.2)",
              borderRadius: "10rem",
              marginBottom: "28px",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "var(--brand-primary)",
                boxShadow: "0 0 10px var(--brand-glow-strong)",
                animation: "pulse-glow 2s infinite",
              }}
            />
            <span
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "var(--brand-primary)",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
              }}
            >
              FiveM PvP Server
            </span>
          </div>

          {/* Title */}
          <h1
            className="fade-in-up"
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
              lineHeight: 0.92,
              color: "var(--text-white)",
              textTransform: "uppercase",
              marginBottom: "20px",
              letterSpacing: "-0.02em",
            }}
          >
            <span className="neon-text">MOONRISE</span>
            <br />
            MILITARY
          </h1>

          {/* Tagline */}
          <p
            className="fade-in-up"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.1rem",
              fontWeight: 500,
              color: "var(--text-secondary)",
              lineHeight: 1.6,
              marginBottom: "16px",
              maxWidth: "520px",
            }}
          >
            {config.tagline}
          </p>
          <p
            className="fade-in-up"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.9rem",
              fontWeight: 400,
              color: "var(--text-muted)",
              lineHeight: 1.5,
              marginBottom: "36px",
              maxWidth: "480px",
            }}
          >
            {config.subTagline}
          </p>

          {/* CTAs */}
          <div className="fade-in-up" style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "48px" }}>
            <a href={config.cfxConnectUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Play size={16} />
              Connect Now
            </a>
            <a href={config.discordInviteUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Join Discord
            </a>
          </div>

          {/* Hero Stats Row */}
          <div
            className="fade-in-up"
            style={{
              display: "flex",
              gap: "32px",
              flexWrap: "wrap",
            }}
          >
            {config.heroStats.map((stat, idx) => (
              <div key={idx} style={{ minWidth: "80px" }}>
                <div
                  style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.6rem",
                    color: "var(--brand-primary)",
                    lineHeight: 1,
                    marginBottom: "4px",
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
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "4px",
          opacity: 0.4,
          cursor: "pointer",
        }}
        onClick={() => document.querySelector("#stats")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span style={{ fontSize: "0.65rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.2em", fontFamily: "'Rajdhani', sans-serif" }}>
          Scroll
        </span>
        <ChevronDown size={16} style={{ color: "var(--text-secondary)", animation: "float 2.5s ease-in-out infinite" }} />
      </div>
    </section>
  );
};
