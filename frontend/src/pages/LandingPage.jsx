import React, { useEffect } from "react";
import { CONFIG } from "../data/mock";
import { Navbar } from "../components/landing/Navbar";
import { HeroSection } from "../components/landing/HeroSection";
import { StatsSection } from "../components/landing/StatsSection";
import { ServerStatus } from "../components/landing/ServerStatus";
import { GameModesSection } from "../components/landing/GameModesSection";
import { FeaturesSection } from "../components/landing/FeaturesSection";
import { ArsenalSection } from "../components/landing/ArsenalSection";
import { CommunitySection } from "../components/landing/CommunitySection";
import { TeamSection } from "../components/landing/TeamSection";
import { RoadmapSection } from "../components/landing/RoadmapSection";
import { FAQSection } from "../components/landing/FAQSection";
import { FooterSection } from "../components/landing/FooterSection";

export default function LandingPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".fade-in-up");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        background: "var(--bg-page)",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <div className="bg-glow" />
      <div className="noise-overlay" />

      <Navbar config={CONFIG} />

      <main style={{ position: "relative", zIndex: 1 }}>
        <HeroSection config={CONFIG} />
        <StatsSection config={CONFIG} />
        <ServerStatus config={CONFIG} />
        <GameModesSection config={CONFIG} />
        <FeaturesSection config={CONFIG} />
        <ArsenalSection config={CONFIG} />
        <CommunitySection config={CONFIG} />
        <TeamSection config={CONFIG} />
        <RoadmapSection config={CONFIG} />
        <FAQSection config={CONFIG} />
      </main>

      <FooterSection config={CONFIG} />
    </div>
  );
}
