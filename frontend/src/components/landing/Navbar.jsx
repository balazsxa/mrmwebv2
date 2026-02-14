import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export const Navbar = ({ config }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Status", href: "#status" },
    { label: "Modes", href: "#gamemodes" },
    { label: "Features", href: "#features" },
    { label: "Arsenal", href: "#arsenal" },
    { label: "Community", href: "#community" },
    { label: "Team", href: "#team" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "FAQ", href: "#faq" },
  ];

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "10px 0" : "16px 0",
          background: scrolled ? "rgba(10, 15, 10, 0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0, 255, 65, 0.06)" : "none",
          transition: "padding 0.3s ease, background 0.3s ease, border-bottom 0.3s ease",
        }}
      >
        <div className="section-container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}
          >
            <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "1.2rem", textTransform: "uppercase", letterSpacing: "-0.02em" }}>
              <span className="neon-text">MOONRISE</span>
              <span style={{ color: "var(--text-white)", marginLeft: "6px" }}>MIL</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }} className="nav-desktop">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--text-white)",
                  fontFamily: "'Rajdhani', sans-serif",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  padding: "6px 12px",
                  cursor: "pointer",
                  borderRadius: "6px",
                  textTransform: "uppercase",
                  letterSpacing: "0.03em",
                  transition: "color 0.3s ease, background 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = "var(--brand-primary)";
                  e.target.style.background = "rgba(0, 255, 65, 0.05)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = "var(--text-white)";
                  e.target.style.background = "none";
                }}
              >
                {link.label}
              </button>
            ))}
            <a
              href={config.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: "0.45em 1.4em", fontSize: "0.78rem", minHeight: "34px", marginLeft: "8px" }}
            >
              Discord
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: "none",
              background: "none",
              border: "1px solid rgba(0, 255, 65, 0.15)",
              borderRadius: "8px",
              padding: "6px",
              cursor: "pointer",
              color: "var(--text-white)",
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="nav-mobile-menu"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99,
            background: "rgba(10, 15, 10, 0.97)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            padding: "20px",
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-white)",
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: "1.3rem",
                fontWeight: 700,
                padding: "10px 24px",
                cursor: "pointer",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--brand-primary)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--text-white)")}
            >
              {link.label}
            </button>
          ))}
          <a href={config.discordInviteUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: "16px" }}>
            Join Discord
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: flex !important; }
        }
        @media (min-width: 901px) {
          .nav-mobile-menu { display: none !important; }
        }
      `}</style>
    </>
  );
};
