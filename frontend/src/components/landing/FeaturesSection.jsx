import React, { useState } from "react";
import {
  Crosshair,
  Shield,
  TrendingUp,
  Cpu,
  Users,
  Trophy,
  Target,
  Zap,
  Bomb,
  Car,
  Swords,
  Settings,
  Palette,
  Package,
  Award,
  Gift,
  BarChart3,
  ChevronUp,
  Star,
  Calendar,
  Medal,
  ShieldCheck,
  ShieldAlert,
  Monitor,
  Wifi,
  Flag,
  Map,
  Mic,
  Eye,
  Flame,
  Coins,
  Box,
  Lock,
} from "lucide-react";

const allIcons = {
  Crosshair, Shield, TrendingUp, Cpu, Users, Trophy, Target, Zap, Bomb, Car,
  Swords, Settings, Palette, Package, Award, Gift, BarChart3, ChevronUp, Star,
  Calendar, Medal, ShieldCheck, ShieldAlert, Monitor, Wifi, Flag, Map, Mic,
  Eye, Flame, Coins, Box, Lock,
};

export const FeaturesSection = ({ config }) => {
  const [activeCategory, setActiveCategory] = useState(0);
  const categories = config.featureCategories;
  const currentCategory = categories[activeCategory];

  return (
    <section
      id="features"
      style={{ padding: "96px 0", position: "relative" }}
    >
      <div className="section-divider" style={{ marginBottom: "96px" }} />

      <div className="section-container">
        <div className="fade-in-up" style={{ textAlign: "center", marginBottom: "48px" }}>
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
            36 Features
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
            Server Features
          </h2>
        </div>

        {/* Category tabs */}
        <div
          className="fade-in-up"
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "40px",
          }}
        >
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className={`category-tab ${idx === activeCategory ? "active" : ""}`}
              onClick={() => setActiveCategory(idx)}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Features grid */}
        <div
          className="fade-in-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }}
        >
          {currentCategory.features.map((feature, idx) => {
            const Icon = allIcons[feature.icon] || Zap;
            return (
              <div
                key={`${activeCategory}-${idx}`}
                className="glass-panel-hover"
                style={{ padding: "28px 24px" }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "rgba(0, 255, 65, 0.08)",
                    border: "1px solid rgba(0, 255, 65, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "16px",
                  }}
                >
                  <Icon size={18} style={{ color: "var(--brand-primary)" }} />
                </div>
                <h3
                  style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    color: "var(--text-white)",
                    marginBottom: "8px",
                    textTransform: "uppercase",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {feature.title}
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
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Total feature count */}
        <div
          className="fade-in-up"
          style={{
            textAlign: "center",
            marginTop: "32px",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.8rem",
            color: "var(--text-muted)",
          }}
        >
          Showing {currentCategory.features.length} of {categories.reduce((acc, c) => acc + c.features.length, 0)} total features
        </div>
      </div>

      <style>{`
        @media (max-width: 991px) {
          #features .fade-in-up:nth-child(3) > div {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          #features .fade-in-up:nth-child(3) > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
