"use client"

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NavigationItem {
  label: string;
  href?: string;
  hasDropdown?: boolean;
}

interface ArenaHeroProps {
  navigation?: NavigationItem[];
  className?: string;
}

export function ArenaHero({ navigation, className }: ArenaHeroProps) {
  const navItems = navigation ?? [
    { label: "Hoe het werkt", href: "#how-it-works" },
    { label: "Tiers", href: "#tiers" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Prijzen", href: "#pricing" },
  ];

  return (
    <section
      className={cn(
        "relative w-full min-h-screen flex flex-col overflow-hidden",
        className
      )}
      style={{
        background:
          "linear-gradient(160deg, #FFF7ED 0%, #FFFBF5 40%, #FFFFFF 100%)",
      }}
      role="banner"
      aria-label="Hero sectie"
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(249,115,22,0.06) 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, rgba(249,115,22,0.04) 0%, transparent 40%)`,
        }}
      />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 flex flex-row justify-between items-center px-8 lg:px-16 py-6"
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #F97316, #EA580C)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M9 2L16 6V12L9 16L2 12V6L9 2Z"
                stroke="white"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 800,
              fontSize: "20px",
              color: "#1a1a1a",
              letterSpacing: "-0.02em",
            }}
          >
            The Arena
          </span>
        </div>

        {/* Navigation */}
        <nav
          className="hidden lg:flex flex-row items-center gap-8"
          aria-label="Main navigation"
        >
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href ?? "#"}
              className="flex flex-row items-center gap-1 hover:opacity-70 transition-opacity"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                fontWeight: 500,
                color: "#4a5568",
                textDecoration: "none",
              }}
            >
              {item.label}
              {item.hasDropdown && (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4 6L8 10L12 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <a
          href="#pricing"
          className="hidden sm:flex px-5 py-2.5 rounded-full transition-all hover:scale-105"
          style={{
            background: "#1a1a1a",
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
            fontWeight: 600,
            color: "#FFFFFF",
            textDecoration: "none",
            boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
          }}
        >
          Start gratis →
        </a>
      </motion.header>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center text-center max-w-4xl gap-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
            style={{
              background: "rgba(249,115,22,0.08)",
              border: "1px solid rgba(249,115,22,0.2)",
            }}
          >
            <span style={{ fontSize: "14px" }}>🏟️</span>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                color: "#EA580C",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              Het platform voor ambitieuze founders
            </span>
          </motion.div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(40px, 6.5vw, 76px)",
              lineHeight: "1.05",
              color: "#1a1a1a",
              letterSpacing: "-0.03em",
            }}
          >
            Van ruw idee naar{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #F97316, #EA580C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              investeerderspitch
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              fontSize: "clamp(16px, 2vw, 21px)",
              lineHeight: "1.6",
              color: "#64748b",
              maxWidth: "580px",
            }}
          >
            The Arena begeleidt jou stap voor stap — met AI-coaching, een
            bewezen tiersysteem en live verbinding met echte scouts, investeerders
            en mentoren wereldwijd.
          </p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href="#pricing"
              className="flex flex-row items-center gap-2 px-8 py-4 rounded-full transition-all hover:scale-105 hover:shadow-xl"
              style={{
                background: "linear-gradient(135deg, #F97316, #EA580C)",
                fontFamily: "Inter, sans-serif",
                fontSize: "17px",
                fontWeight: 600,
                color: "#FFFFFF",
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(249,115,22,0.35)",
              }}
            >
              Betreed de Arena
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M7 10H13M13 10L10 7M13 10L10 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              href="#how-it-works"
              className="px-8 py-4 rounded-full transition-all hover:scale-105"
              style={{
                background: "transparent",
                border: "1.5px solid #e2e8f0",
                fontFamily: "Inter, sans-serif",
                fontSize: "17px",
                fontWeight: 500,
                color: "#1a1a1a",
                textDecoration: "none",
              }}
            >
              Hoe het werkt
            </a>
          </motion.div>

          {/* Disclaimer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              fontWeight: 400,
              color: "#94a3b8",
            }}
          >
            Geen creditcard nodig · Internationale toegang · Start vandaag
          </motion.p>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-row items-center gap-3"
          >
            <div className="flex flex-row -space-x-2">
              {[
                "https://i.pravatar.cc/150?img=11",
                "https://i.pravatar.cc/150?img=22",
                "https://i.pravatar.cc/150?img=33",
                "https://i.pravatar.cc/150?img=44",
                "https://i.pravatar.cc/150?img=55",
              ].map((avatar, index) => (
                <img
                  key={index}
                  src={avatar}
                  alt={`Founder ${index + 1}`}
                  className="rounded-full border-2 border-white"
                  style={{ width: "38px", height: "38px", objectFit: "cover" }}
                />
              ))}
            </div>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                fontWeight: 500,
                color: "#4a5568",
              }}
            >
              <strong>1.200+</strong> founders gingen je voor
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative z-10 w-full"
        style={{
          borderTop: "1px solid rgba(0,0,0,0.06)",
          background: "rgba(255,255,255,0.8)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="max-w-4xl mx-auto px-8 py-6 grid grid-cols-3 gap-4">
          {[
            { value: "1.200+", label: "Actieve founders" },
            { value: "340+", label: "Scouts & investeerders" },
            { value: "€12M+", label: "Gefaciliteerd kapitaal" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(22px, 3vw, 32px)",
                  color: "#1a1a1a",
                  letterSpacing: "-0.02em",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "#94a3b8",
                  marginTop: "2px",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
