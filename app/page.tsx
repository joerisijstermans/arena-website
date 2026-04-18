"use client";

import { ArenaHero } from "@/components/ui/arena-hero";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { motion } from "framer-motion";

// ─── How It Works ────────────────────────────────────────────────────────────

function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "💡",
      title: "Pitch je idee",
      description:
        "Beschrijf je ruwe idee in The Arena. Onze AI-coach analyseert je pitch en geeft direct gerichte feedback om je verhaal scherper te maken.",
    },
    {
      number: "02",
      icon: "🏋️",
      title: "Train met AI-coaching",
      description:
        "Doorloop een bewezen trainingsprogramma: van businessmodel tot pitch deck. 24/7 beschikbaar, op jouw tempo.",
    },
    {
      number: "03",
      icon: "🎯",
      title: "Verbind met scouts",
      description:
        "Klaar? Betreed de Arena en kom live in contact met investeerders, mentoren en partners die perfect bij jouw fase passen.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 px-8"
      style={{ background: "#FFFFFF" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "rgba(249,115,22,0.08)",
              color: "#EA580C",
              border: "1px solid rgba(249,115,22,0.2)",
            }}
          >
            Hoe het werkt
          </span>
          <h2
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 48px)",
              color: "#1a1a1a",
              letterSpacing: "-0.02em",
              lineHeight: "1.15",
              marginTop: "12px",
            }}
          >
            Drie stappen naar jouw deal
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "18px",
              color: "#64748b",
              maxWidth: "520px",
              margin: "16px auto 0",
              lineHeight: "1.6",
            }}
          >
            Een helder pad van eerste idee tot echte investeerder.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-10 left-full w-full h-px z-0"
                  style={{
                    background:
                      "linear-gradient(90deg, #e2e8f0 0%, transparent 100%)",
                    width: "calc(100% - 80px)",
                    left: "calc(100% - 40px)",
                  }}
                />
              )}

              <div
                className="relative z-10 flex flex-col gap-5 p-8 rounded-2xl"
                style={{
                  background: "#FAFAFA",
                  border: "1px solid #f1f5f9",
                }}
              >
                <div className="flex items-center gap-4">
                  <span style={{ fontSize: "32px" }}>{step.icon}</span>
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 800,
                      fontSize: "13px",
                      color: "#EA580C",
                      letterSpacing: "0.08em",
                    }}
                  >
                    STAP {step.number}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 700,
                    fontSize: "22px",
                    color: "#1a1a1a",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "15px",
                    color: "#64748b",
                    lineHeight: "1.65",
                  }}
                >
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Tier System ─────────────────────────────────────────────────────────────

function TierSystem() {
  const tiers = [
    {
      name: "Tier 1",
      emoji: "🥉",
      subtitle: "Eerste idee · Pre-seed",
      description:
        "Je hebt een idee en wil weten of het hout snijdt. Begin hier met je eerste ruwe pitch.",
      scouts: "Angel investors, vroege mentoren",
      color: "#6B7280",
      bg: "#F9FAFB",
      border: "#E5E7EB",
    },
    {
      name: "Tier 2",
      emoji: "🥈",
      subtitle: "Validated concept · MVP",
      description:
        "Je hebt je concept gevalideerd en een eerste product. Klaar voor serieuze feedback.",
      scouts: "Seed-investeerders, accelerators",
      color: "#0EA5E9",
      bg: "#F0F9FF",
      border: "#BAE6FD",
    },
    {
      name: "Tier 3",
      emoji: "🥇",
      subtitle: "Groeiende omzet",
      description:
        "Je genereert omzet en wil schalen. Kom in contact met de juiste groeikatalysatoren.",
      scouts: "Series A-investeerders, strategische partners",
      color: "#8B5CF6",
      bg: "#FAF5FF",
      border: "#DDD6FE",
    },
    {
      name: "Diamond",
      emoji: "💎",
      subtitle: "Scale-up klaar",
      description:
        "De elite league. Alleen de meest veelbelovende founders bereiken dit niveau.",
      scouts: "Top VC's, corporate ventures, internationale partners",
      color: "#F59E0B",
      bg: "linear-gradient(135deg, #FFFBEB, #FEF3C7)",
      border: "#FCD34D",
      isDiamond: true,
    },
  ];

  return (
    <section
      id="tiers"
      className="py-24 px-8"
      style={{
        background: "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "rgba(249,115,22,0.08)",
              color: "#EA580C",
              border: "1px solid rgba(249,115,22,0.2)",
            }}
          >
            Tiersysteem
          </span>
          <h2
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 48px)",
              color: "#1a1a1a",
              letterSpacing: "-0.02em",
              lineHeight: "1.15",
              marginTop: "12px",
            }}
          >
            Elke founder op zijn eigen niveau
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "18px",
              color: "#64748b",
              maxWidth: "520px",
              margin: "16px auto 0",
              lineHeight: "1.6",
            }}
          >
            Het tiersysteem zorgt dat scouts altijd de meest relevante founders
            zien — en vice versa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="flex flex-col p-6 rounded-2xl relative overflow-hidden cursor-default"
              style={{
                background: tier.bg,
                border: `1.5px solid ${tier.border}`,
                boxShadow: tier.isDiamond
                  ? "0 8px 32px rgba(245,158,11,0.15)"
                  : "0 2px 12px rgba(0,0,0,0.04)",
              }}
            >
              {tier.isDiamond && (
                <div
                  className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{
                    background: "rgba(245,158,11,0.15)",
                    color: "#D97706",
                  }}
                >
                  ELITE
                </div>
              )}

              <div className="flex flex-col gap-4 flex-1">
                <span style={{ fontSize: "36px" }}>{tier.emoji}</span>

                <div>
                  <h3
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 800,
                      fontSize: "20px",
                      color: tier.color,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {tier.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#94a3b8",
                      marginTop: "2px",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                    }}
                  >
                    {tier.subtitle}
                  </p>
                </div>

                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    color: "#4a5568",
                    lineHeight: "1.6",
                    flex: 1,
                  }}
                >
                  {tier.description}
                </p>

                <div
                  className="pt-4 mt-auto"
                  style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}
                >
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "11px",
                      fontWeight: 600,
                      color: "#94a3b8",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      marginBottom: "4px",
                    }}
                  >
                    Scouts & partners
                  </p>
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "13px",
                      color: "#4a5568",
                      lineHeight: "1.5",
                    }}
                  >
                    {tier.scouts}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features / USPs ─────────────────────────────────────────────────────────

function Features() {
  const features = [
    {
      icon: "🏟️",
      title: "Unieke arena-ervaring",
      description:
        "Geen saai platform, maar een beleving die spanning en motivatie opwekt. Elke stap voelt als winnen.",
    },
    {
      icon: "🤖",
      title: "AI-coach als personal trainer",
      description:
        "24/7 beschikbaar, met kennis van alle trainingsmaterialen. Jouw persoonlijke pitchcoach, altijd binnen handbereik.",
    },
    {
      icon: "🎯",
      title: "Gekwalificeerde dealflow",
      description:
        "Scouts krijgen alleen founders te zien die de volledige voorbereiding hebben doorlopen. Geen ruis, alleen kwaliteit.",
    },
    {
      icon: "🏆",
      title: "Tiersysteem als kwaliteitsfilter",
      description:
        "Scouts zien founders op hun eigen niveau. Het systeem werkt als een selectiemechanisme dat voor beide kanten waarde creëert.",
    },
    {
      icon: "🌍",
      title: "Schaalbaar én internationaal",
      description:
        "Het model werkt in elke taal, elke sector en elk land. Talent verbinden met kapitaal, wereldwijd.",
    },
  ];

  return (
    <section
      className="py-24 px-8"
      style={{ background: "#FFFFFF" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "rgba(249,115,22,0.08)",
              color: "#EA580C",
              border: "1px solid rgba(249,115,22,0.2)",
            }}
          >
            Waarom The Arena
          </span>
          <h2
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 48px)",
              color: "#1a1a1a",
              letterSpacing: "-0.02em",
              lineHeight: "1.15",
              marginTop: "12px",
            }}
          >
            Gebouwd voor founders die het menen
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="flex flex-col gap-4 p-7 rounded-2xl"
              style={{
                background: "#FAFAFA",
                border: "1px solid #f1f5f9",
              }}
            >
              <span style={{ fontSize: "32px" }}>{feature.icon}</span>
              <h3
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 700,
                  fontSize: "18px",
                  color: "#1a1a1a",
                  letterSpacing: "-0.01em",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "15px",
                  color: "#64748b",
                  lineHeight: "1.65",
                }}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            whileHover={{ y: -4 }}
            className="flex flex-col gap-4 p-7 rounded-2xl justify-between"
            style={{
              background: "linear-gradient(135deg, #F97316, #EA580C)",
              border: "none",
            }}
          >
            <span style={{ fontSize: "32px" }}>🚀</span>
            <div>
              <h3
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 700,
                  fontSize: "18px",
                  color: "#FFFFFF",
                  letterSpacing: "-0.01em",
                }}
              >
                Klaar om de Arena te betreden?
              </h3>
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "15px",
                  color: "rgba(255,255,255,0.8)",
                  lineHeight: "1.65",
                  marginTop: "8px",
                }}
              >
                Begin vandaag nog met je eerste pitch.
              </p>
            </div>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all hover:scale-105 self-start"
              style={{
                background: "rgba(255,255,255,0.2)",
                color: "#FFFFFF",
                fontSize: "15px",
                textDecoration: "none",
                backdropFilter: "blur(4px)",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              Start nu →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ─────────────────────────────────────────────────────────────────

function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "€29",
      period: "/ maand",
      description: "Voor founders in de beginfase. Kom binnen en begin te bouwen.",
      features: [
        "Toegang tot Tier 1 & 2",
        "AI-coach feedback",
        "Basis trainingsmodules",
        "Community toegang",
        "Maandelijkse pitch review",
      ],
      cta: "Begin gratis",
      highlighted: false,
    },
    {
      name: "Groeier",
      price: "€89",
      period: "/ maand",
      description: "Voor founders die klaar zijn voor serieuze investeerders.",
      features: [
        "Toegang tot alle tiers",
        "Onbeperkte AI-coaching",
        "Volledige trainingsbibliotheek",
        "Live scout-sessies",
        "Pitch deck review",
        "Priority matchmaking",
      ],
      cta: "Meest populair",
      highlighted: true,
    },
    {
      name: "Diamond",
      price: "Op maat",
      period: "",
      description: "Voor scale-ups die klaar zijn voor top VC's en corporate ventures.",
      features: [
        "Diamond League toegang",
        "Dedicated accountmanager",
        "Exclusieve deal pipeline",
        "VIP scout-evenementen",
        "Matchmaking fees bij deal",
        "Premium scoutfilters",
      ],
      cta: "Neem contact op",
      highlighted: false,
    },
  ];

  return (
    <section
      id="pricing"
      className="py-24 px-8"
      style={{
        background: "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "rgba(249,115,22,0.08)",
              color: "#EA580C",
              border: "1px solid rgba(249,115,22,0.2)",
            }}
          >
            Prijzen
          </span>
          <h2
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 48px)",
              color: "#1a1a1a",
              letterSpacing: "-0.02em",
              lineHeight: "1.15",
              marginTop: "12px",
            }}
          >
            Investeer in je eigen succes
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "18px",
              color: "#64748b",
              maxWidth: "480px",
              margin: "16px auto 0",
              lineHeight: "1.6",
            }}
          >
            Begin betaalbaar. Schaal mee als jouw ambities groeien.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="flex flex-col p-8 rounded-2xl relative"
              style={{
                background: plan.highlighted
                  ? "linear-gradient(160deg, #1a1a1a, #2d2d2d)"
                  : "#FFFFFF",
                border: plan.highlighted
                  ? "none"
                  : "1.5px solid #f1f5f9",
                boxShadow: plan.highlighted
                  ? "0 20px 60px rgba(0,0,0,0.2)"
                  : "0 2px 12px rgba(0,0,0,0.04)",
              }}
            >
              {plan.highlighted && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold"
                  style={{
                    background: "linear-gradient(135deg, #F97316, #EA580C)",
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  Meest gekozen
                </div>
              )}

              <div className="flex flex-col gap-2 mb-6">
                <h3
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 700,
                    fontSize: "18px",
                    color: plan.highlighted ? "#FFFFFF" : "#1a1a1a",
                  }}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 800,
                      fontSize: "36px",
                      color: plan.highlighted ? "#FFFFFF" : "#1a1a1a",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "14px",
                        color: plan.highlighted
                          ? "rgba(255,255,255,0.6)"
                          : "#94a3b8",
                      }}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    color: plan.highlighted ? "rgba(255,255,255,0.7)" : "#64748b",
                    lineHeight: "1.5",
                  }}
                >
                  {plan.description}
                </p>
              </div>

              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((feature, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      className="mt-0.5 shrink-0"
                    >
                      <circle
                        cx="9"
                        cy="9"
                        r="9"
                        fill={plan.highlighted ? "rgba(249,115,22,0.3)" : "rgba(249,115,22,0.1)"}
                      />
                      <path
                        d="M5.5 9L7.5 11L12.5 6.5"
                        stroke={plan.highlighted ? "#F97316" : "#EA580C"}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "14px",
                        color: plan.highlighted ? "rgba(255,255,255,0.85)" : "#4a5568",
                      }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="w-full py-3.5 rounded-xl font-semibold text-center transition-all hover:scale-105 block"
                style={{
                  background: plan.highlighted
                    ? "linear-gradient(135deg, #F97316, #EA580C)"
                    : "transparent",
                  border: plan.highlighted
                    ? "none"
                    : "1.5px solid #e2e8f0",
                  color: plan.highlighted ? "#FFFFFF" : "#1a1a1a",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "15px",
                  textDecoration: "none",
                  boxShadow: plan.highlighted
                    ? "0 4px 16px rgba(249,115,22,0.4)"
                    : "none",
                }}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            color: "#94a3b8",
          }}
        >
          Alle prijzen zijn excl. BTW · 14 dagen niet goed, geld terug garantie
        </motion.p>
      </div>
    </section>
  );
}

// ─── Final CTA ───────────────────────────────────────────────────────────────

function FinalCTA() {
  return (
    <section className="py-24 px-8" style={{ background: "#FFFFFF" }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center flex flex-col items-center gap-8 py-16 px-8 rounded-3xl"
          style={{
            background: "linear-gradient(135deg, #1a1a1a, #2d2d2d)",
            boxShadow: "0 24px 80px rgba(0,0,0,0.15)",
          }}
        >
          <span style={{ fontSize: "48px" }}>🏟️</span>

          <h2
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 44px)",
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              lineHeight: "1.15",
            }}
          >
            Jouw plek in de Arena wacht
          </h2>

          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "18px",
              color: "rgba(255,255,255,0.7)",
              maxWidth: "460px",
              lineHeight: "1.6",
            }}
          >
            Meer dan 1.200 founders gingen je voor. Sluit je aan bij een
            community van ambitieuze ondernemers die klaar zijn om de wereld te
            veroveren.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#pricing"
              className="px-8 py-4 rounded-full font-semibold text-center transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #F97316, #EA580C)",
                color: "#FFFFFF",
                fontFamily: "Inter, sans-serif",
                fontSize: "17px",
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(249,115,22,0.4)",
              }}
            >
              Betreed de Arena →
            </a>
            <a
              href="#how-it-works"
              className="px-8 py-4 rounded-full font-semibold text-center transition-all hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#FFFFFF",
                fontFamily: "Inter, sans-serif",
                fontSize: "17px",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              Leer meer
            </a>
          </div>

          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            Geen creditcard · Direct starten · Internationaal platform
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      className="py-12 px-8"
      style={{
        background: "#F8FAFC",
        borderTop: "1px solid #f1f5f9",
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "7px",
                background: "linear-gradient(135deg, #F97316, #EA580C)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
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
                fontSize: "18px",
                color: "#1a1a1a",
                letterSpacing: "-0.02em",
              }}
            >
              The Arena
            </span>
          </div>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              color: "#94a3b8",
              maxWidth: "260px",
              lineHeight: "1.6",
            }}
          >
            Van ruw idee naar investeerderspitch. Wereldwijd. Schaalbaar. Jouw
            moment.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              title: "Platform",
              links: ["Hoe het werkt", "Tiersysteem", "AI-coaching", "Scouts"],
            },
            {
              title: "Bedrijf",
              links: ["Over ons", "Blog", "Carrières", "Pers"],
            },
            {
              title: "Support",
              links: ["FAQ", "Contact", "Privacy", "Voorwaarden"],
            },
          ].map((col, i) => (
            <div key={i} className="flex flex-col gap-3">
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#1a1a1a",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                {col.title}
              </p>
              {col.links.map((link, li) => (
                <a
                  key={li}
                  href="#"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    color: "#64748b",
                    textDecoration: "none",
                  }}
                  className="hover:text-gray-900 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div
        className="max-w-6xl mx-auto mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
        style={{ borderTop: "1px solid #e2e8f0" }}
      >
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            color: "#94a3b8",
          }}
        >
          © 2026 The Arena. Alle rechten voorbehouden.
        </p>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            color: "#94a3b8",
          }}
        >
          Made with ❤️ for ambitious founders worldwide
        </p>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ArenaLandingPage() {
  return (
    <main>
      <ArenaHero />
      <HowItWorks />
      <TierSystem />
      <Features />
      <AnimatedTestimonials
        title="Wat founders zeggen"
        subtitle="Meer dan 1.200 ondernemers gingen je voor. Dit zeggen ze over The Arena."
        badgeText="Echte ervaringen"
        autoRotateInterval={5000}
        testimonials={[
          {
            id: 1,
            name: "Sophie van der Berg",
            role: "Oprichter",
            company: "GreenLoop",
            content:
              "Ik had een idee maar geen idee hoe ik het moest presenteren. Na 6 weken in The Arena stond ik voor mijn eerste investeerder. Nu hebben we €250K seed ronde opgehaald.",
            rating: 5,
            avatar: "https://randomuser.me/api/portraits/women/32.jpg",
          },
          {
            id: 2,
            name: "Marcus Okoye",
            role: "CEO",
            company: "PayStack Nigeria",
            content:
              "De AI-coaching is op een ander niveau. Het geeft feedback die normaal een dure mentor je zou geven. Het tiersysteem zorgt dat je alleen serieuze scouts ontmoet.",
            rating: 5,
            avatar: "https://randomuser.me/api/portraits/men/46.jpg",
          },
          {
            id: 3,
            name: "Lena Müller",
            role: "Co-founder",
            company: "ClimaTech Berlin",
            content:
              "Als international founder was ik bang dat lokale barrières een probleem zouden zijn. Dat bleek onzin — The Arena is echt globaal. We hebben nu investors uit Nederland, UK en Singapore.",
            rating: 5,
            avatar: "https://randomuser.me/api/portraits/women/68.jpg",
          },
        ]}
        trustedCompanies={[
          "Techleap",
          "Rockstart",
          "Peak Capital",
          "EY",
          "ABN AMRO",
        ]}
        trustedCompaniesTitle="Vertrouwd door scouts van toonaangevende organisaties"
      />
      <Pricing />
      <FinalCTA />
      <Footer />
    </main>
  );
}
