"use client";

import React, { useState } from "react";
import Link from "next/link";

interface LifecycleStage {
  num: string;
  short: string;
  title: string;
  summary: string;
  deliverables: string[];
  standards: string;
}

const STAGES: LifecycleStage[] = [
  {
    num: "01",
    short: "FEED & Spec",
    title: "Early Engineering & Material Selection",
    summary:
      "Our engineers work alongside Owners, EPCs and plant reliability teams during FEED and scoping to optimise alloy grades, wall schedules, wear linings and total installed cost.",
    deliverables: [
      "MTO & isometric review for constructability and lead-time risk",
      "Alloy vs CRA clad vs fluoropolymer vs PFP-RX trade-off analysis",
      "Budgetary estimating & long-lead item scheduling",
    ],
    standards: "ASME B31.3 / B31.8 · API 5L · ASTM F1545",
  },
  {
    num: "02",
    short: "Global Mills",
    title: "Tier-1 Global Mill & Alloy Sourcing",
    summary:
      "38+ years of direct relationships with pre-qualified mills across Europe, Asia and North America — combined with Perth warehouse stockholding in Bibra Lake.",
    deliverables: [
      "Approved Manufacturer List (AML) alignment for Tier-1 operators",
      "Exotic alloy consolidation (Duplex, Super Duplex, Inconel, Hastelloy, Titanium)",
      "Multi-mill package consolidation under one commercial contract",
    ],
    standards: "ISO 9001:2015 · Approved Tier-1 AMLs",
  },
  {
    num: "03",
    short: "Pipebase QA",
    title: "Pipebase QMS & Full Traceability",
    summary:
      "Every heat number, mill test certificate, ITP hold point and third-party witness inspection is tracked end-to-end inside PFP's proprietary Pipebase quality platform.",
    deliverables: [
      "100% heat-number traceability from mill melt to site laydown",
      "EN 10204 3.1 / 3.2 certification, PMI, UT/RT & hydro test verification",
      "Audit-ready digital Manufacturer's Data Reports (MDRs)",
    ],
    standards: "Bureau Veritas AU007245-1 · EN 10204 3.1 / 3.2",
  },
  {
    num: "04",
    short: "Coat & Fab",
    title: "Coatings, Lining & Custom Fabrication",
    summary:
      "Single-point accountability for FBE, 3LPE, concrete weight coating, internal primed FBE, ASTM F1545 fluoropolymer spooling, IFJC robotic coating and bespoke forgings.",
    deliverables: [
      "Factory FBE, 3LPE/3LPP, CWC and hot-induction bending",
      "15 kV spark-tested PTFE/PFA/PVDF lined isometric spools",
      "Equalateral tees, wye pieces, buckle arrestors & modular skids",
    ],
    standards: "DNV-ST-F101 · ISO 21809 · ASME VIII / TEMA",
  },
  {
    num: "05",
    short: "Logistics",
    title: "Integrated Freight & Site Logistics",
    summary:
      "Dedicated project expediting, export packing, quarantine/biosecurity compliance and sequenced freight direct to remote mine sites, ports and fabrication yards.",
    deliverables: [
      "Active mill expediting & weekly schedule visibility",
      "Quarantine-compliant export crating & heavy-haul coordination",
      "Staged deliveries across WA, Pilbara, QLD, VIC, SA & NT",
    ],
    standards: "Project Schedule & Expediting Control",
  },
  {
    num: "06",
    short: "Shutdowns",
    title: "Rapid Response & Shutdown Mobilisation",
    summary:
      "Lean, 100% Australian-owned decision making means zero corporate bureaucracy when a plant is down — backed by strategic stockist access and same-day response.",
    deliverables: [
      "Same-business-day quoting from Perth, Brisbane & Melbourne desks",
      "Priority breakdown sourcing & replacement heat exchanger bundles",
      "Dedicated account engineers who stay on the job through commissioning",
    ],
    standards: "Same-Day Engineering Response · 100% Australian Owned",
  },
];

export default function CapabilityLifecycle() {
  const [activeIdx, setActiveIdx] = useState(2); // Default highlight Pipebase QA
  const active = STAGES[activeIdx];

  // 6 evenly spaced nodes around an SVG circle
  const cx = 220;
  const cy = 220;
  const r = 152;

  return (
    <section className="v2-lifecycle-section" id="about">
      <div className="v2-container">
        <div className="v2-section-head v2-section-head-light">
          <span className="v2-eyebrow v2-eyebrow-dark">Complete Project Lifecycle · Since 1987</span>
          <h2 className="v2-h2 v2-h2-dark">
            Over <span className="v2-green">38 Years</span> &amp; <span className="v2-green">$250M+</span> in Complete Project Supply
          </h2>
          <p className="v2-lead v2-lead-dark">
            More than a stockist — PFP integrates early engineering, global mill sourcing, Pipebase QA/QC and site delivery into one accountable supply chain. Select any stage to inspect deliverables.
          </p>
        </div>

        <div className="v2-lifecycle-grid">
          {/* Interactive SVG Wheel */}
          <div className="v2-wheel-panel">
            <svg viewBox="0 0 440 440" className="v2-wheel-svg" role="img" aria-label="PFP 6-stage project supply lifecycle">
              {/* Outer technical rings */}
              <circle cx={cx} cy={cy} r={186} fill="none" stroke="rgba(21,54,28,0.08)" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(21,54,28,0.16)" strokeWidth="2" />
              <circle cx={cx} cy={cy} r={84} fill="#15361c" />
              <circle cx={cx} cy={cy} r={92} fill="none" stroke="rgba(70,184,103,0.4)" strokeWidth="1.5" />

              {/* Spokes */}
              {STAGES.map((stage, i) => {
                const angle = ((i * 60 - 90) * Math.PI) / 180;
                const x = cx + r * Math.cos(angle);
                const y = cy + r * Math.sin(angle);
                const isActive = i === activeIdx;
                return (
                  <g key={stage.num}>
                    <line
                      x1={cx + 92 * Math.cos(angle)}
                      y1={cy + 92 * Math.sin(angle)}
                      x2={x}
                      y2={y}
                      stroke={isActive ? "#46b867" : "rgba(21,54,28,0.14)"}
                      strokeWidth={isActive ? 2.5 : 1}
                    />
                  </g>
                );
              })}

              {/* Center Hub */}
              <text x={cx} y={cy - 14} textAnchor="middle" fill="#46b867" fontSize="11" fontWeight="700" letterSpacing="2">
                PFP (AUST)
              </text>
              <text x={cx} y={cy + 10} textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">
                $250M+
              </text>
              <text x={cx} y={cy + 29} textAnchor="middle" fill="rgba(255,255,255,0.68)" fontSize="10" fontWeight="600" letterSpacing="1">
                DELIVERED SINCE 1987
              </text>

              {/* Interactive Nodes */}
              {STAGES.map((stage, i) => {
                const angle = ((i * 60 - 90) * Math.PI) / 180;
                const x = cx + r * Math.cos(angle);
                const y = cy + r * Math.sin(angle);
                const isActive = i === activeIdx;
                return (
                  <g
                    key={stage.num}
                    onClick={() => setActiveIdx(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIdx(i);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isActive}
                    aria-label={`${stage.num} ${stage.title}`}
                    style={{ cursor: "pointer" }}
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? 42 : 36}
                      fill={isActive ? "#46b867" : "#ffffff"}
                      stroke={isActive ? "#15361c" : "rgba(21,54,28,0.22)"}
                      strokeWidth={isActive ? 3 : 1.5}
                      style={{ transition: "all 0.2s ease" }}
                    />
                    <text
                      x={x}
                      y={y - 5}
                      textAnchor="middle"
                      fill={isActive ? "#ffffff" : "#46b867"}
                      fontSize="11"
                      fontWeight="800"
                    >
                      {stage.num}
                    </text>
                    <text
                      x={x}
                      y={y + 11}
                      textAnchor="middle"
                      fill={isActive ? "#ffffff" : "#15361c"}
                      fontSize="10"
                      fontWeight="700"
                    >
                      {stage.short}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right: Stage Detail & Deliverables */}
          <div className="v2-lifecycle-detail">
            <div className="v2-stage-pills">
              {STAGES.map((s, i) => (
                <button
                  key={s.num}
                  type="button"
                  className={`v2-stage-pill${i === activeIdx ? " active" : ""}`}
                  onClick={() => setActiveIdx(i)}
                >
                  <span>{s.num}</span> {s.short}
                </button>
              ))}
            </div>

            <div className="v2-stage-card" key={active.num}>
              <div className="v2-stage-kicker">STAGE {active.num} OF 06 · {active.standards}</div>
              <h3>{active.title}</h3>
              <p>{active.summary}</p>

              <ul className="v2-stage-list">
                {active.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>

              <div className="v2-stage-actions">
                <a href="#contact" className="v2-btn-dark">
                  Discuss Your Project Scope →
                </a>
                <Link href="/quality" className="v2-btn-ghost-dark">
                  Inspect Pipebase QMS &amp; Pre-Qual
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
