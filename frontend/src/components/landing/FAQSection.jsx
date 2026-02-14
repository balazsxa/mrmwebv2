import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export const FAQSection = ({ config }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" style={{ padding: "96px 0", position: "relative" }}>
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
            Got Questions?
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
            FAQ
          </h2>
        </div>

        <div className="fade-in-up" style={{ maxWidth: "800px", margin: "0 auto" }}>
          {config.faq.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  borderBottom: "1px solid var(--glass-border)",
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  style={{
                    width: "100%",
                    padding: "20px 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "16px",
                    textAlign: "left",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <HelpCircle
                      size={16}
                      style={{
                        color: isOpen ? "var(--brand-primary)" : "var(--text-muted)",
                        flexShrink: 0,
                        transition: "color 0.3s ease",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        fontSize: "1.05rem",
                        fontWeight: 600,
                        color: isOpen ? "var(--brand-primary)" : "var(--text-white)",
                        textTransform: "uppercase",
                        letterSpacing: "-0.01em",
                        transition: "color 0.3s ease",
                      }}
                    >
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    size={18}
                    style={{
                      color: isOpen ? "var(--brand-primary)" : "var(--text-muted)",
                      flexShrink: 0,
                      transform: isOpen ? "rotate(180deg)" : "rotate(0)",
                      transition: "transform 0.3s ease, color 0.3s ease",
                    }}
                  />
                </button>

                <div
                  style={{
                    maxHeight: isOpen ? "200px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.4s ease, padding 0.3s ease, opacity 0.3s ease",
                    opacity: isOpen ? 1 : 0,
                    paddingBottom: isOpen ? "20px" : "0",
                    paddingLeft: "28px",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.85rem",
                      fontWeight: 400,
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                      maxWidth: "640px",
                    }}
                  >
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
