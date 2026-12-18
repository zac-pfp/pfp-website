"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PRODUCT_CATALOG, ProductCatalogItem } from "@/lib/catalog";
import { useRfq } from "./RfqContext";

type MediaId =
  | "slurry"
  | "sour-gas"
  | "acids"
  | "oil-gas-line"
  | "seawater"
  | "heat-transfer"
  | "custom-fab";

type TempBand = "cryo" | "ambient" | "mid" | "high" | "extreme";
type PressureBand = "low" | "med" | "high" | "extreme";
type PriorityId = "wear" | "corrosion" | "fast-install" | "traceability" | "shutdown";

const MEDIA_OPTIONS: { id: MediaId; label: string; hint: string }[] = [
  { id: "slurry", label: "Abrasive Slurry / Tailings", hint: "Iron ore, concentrate, mineral sands, backfill" },
  { id: "sour-gas", label: "Sour Gas (H₂S / CO₂) & Subsea", hint: "Offshore flowlines, manifolds, wet sour service" },
  { id: "acids", label: "Concentrated Acids / Caustics", hint: "H₂SO₄, HCl, solvents, hydrometallurgy" },
  { id: "oil-gas-line", label: "Oil, Gas & LNG Transmission", hint: "API 5L / DNV pipelines, high-pressure process" },
  { id: "seawater", label: "Seawater / High-Chloride Brine", hint: "Dewatering, borefields, desalination, cooling" },
  { id: "heat-transfer", label: "Thermal / Heat Transfer", hint: "Shell & tube exchangers, replacement bundles" },
  { id: "custom-fab", label: "Spools, Forgings & Subsea", hint: "Equalateral tees, wye pieces, modular skids" },
];

const TEMP_OPTIONS: { id: TempBand; label: string }[] = [
  { id: "cryo", label: "< 0 °C (Cryo)" },
  { id: "ambient", label: "0 – 80 °C" },
  { id: "mid", label: "80 – 150 °C" },
  { id: "high", label: "150 – 260 °C" },
  { id: "extreme", label: "> 260 °C" },
];

const PRESSURE_OPTIONS: { id: PressureBand; label: string }[] = [
  { id: "low", label: "< 1.6 MPa (CL150)" },
  { id: "med", label: "1.6 – 5 MPa (CL300)" },
  { id: "high", label: "5 – 15 MPa (CL600–900)" },
  { id: "extreme", label: "> 15 MPa (CL1500+)" },
];

const PRIORITY_OPTIONS: { id: PriorityId; label: string }[] = [
  { id: "wear", label: "Max Wear Life" },
  { id: "corrosion", label: "Zero Corrosion" },
  { id: "fast-install", label: "Fast Install / No Field Weld" },
  { id: "traceability", label: "Full MDR / EN 10204 3.2" },
  { id: "shutdown", label: "Urgent Shutdown Lead Time" },
];

interface Recommendation {
  product: ProductCatalogItem;
  matchLabel: string;
  rationale: string;
  suggestedConfig: string;
}

function scoreSystems(
  media: MediaId,
  temp: TempBand,
  pressure: PressureBand,
  priority: PriorityId
): { primary: Recommendation; alternative: Recommendation } {
  const bySlug = (slug: string) => PRODUCT_CATALOG.find((p) => p.slug === slug)!;

  if (media === "slurry") {
    const subVariant =
      pressure === "low"
        ? "PFP-RX Co-Extruded PE (DN90–DN630, 0.8–1.6 MPa)"
        : priority === "fast-install"
          ? "PFP-RX Wear-Lined RTP (Spoolable, High Pressure)"
          : "PFP-RX Lined Steel (High-Pressure Plant & Pump Discharge)";
    return {
      primary: {
        product: bySlug("pfp-rx-abrasion"),
        matchLabel: "98% Duty Match · Proven Slurry Winner",
        rationale:
          "Ring Rope Abrasion lab testing confirms PFP-RX POE delivers up to 10× carbon steel life (3.7×–8.2× lower wear loss vs X65 steel, HDPE and rubber) in coarse tailings and concentrate slurries.",
        suggestedConfig: subVariant,
      },
      alternative: {
        product: bySlug(temp === "ambient" && priority === "fast-install" ? "reinforced-thermoplastic" : "composite-lined"),
        matchLabel: "Alternative Option",
        rationale:
          temp === "ambient" && priority === "fast-install"
            ? "For corrosive water/mild-solids overland transfer where coil deployment speed dominates."
            : "If slurry is simultaneously highly acidic/chemical, PVDF or HDPE-lined steel combines chemical barrier with high abrasion resistance.",
        suggestedConfig:
          temp === "ambient" && priority === "fast-install"
            ? "Spoolable RTP with swaged flanged/clamp connectors"
            : "ASTM F1545 PVDF or HDPE Lined Steel Spools",
      },
    };
  }

  if (media === "acids") {
    const useExotic = temp === "extreme" || pressure === "high" || pressure === "extreme";
    if (useExotic) {
      return {
        primary: {
          product: bySlug("pipe-fittings-valves"),
          matchLabel: "96% Duty Match · High-Temp / High-Pressure Acid",
          rationale:
            "Above 200 °C or ANSI Class 300+, fluoropolymer liners reach thermal/pressure limits. Exotic alloys (Hastelloy C-276, Titanium, Alloy 20, Inconel 625) provide full pressure containment.",
          suggestedConfig: "Hastelloy C-276 / Alloy 20 / Titanium Pipe, Fittings & Actuated Valves",
        },
        alternative: {
          product: bySlug("bi-metal"),
          matchLabel: "CAPEX-Optimised Alternative",
          rationale:
            "For large diameters (8\"+), metallurgically bonded CRA clad pipe cuts exotic alloy material cost while preserving full corrosion resistance.",
          suggestedConfig: "Hot Roll Bonded / Weld Overlay CRA Clad Pipe & Fittings",
        },
      };
    }
    const linerRec =
      temp === "high"
        ? "PTFE or PFA Lined Steel (up to +200 °C, CL150/300)"
        : priority === "wear"
          ? "ETFE or PVDF Lined Steel (High Mechanical & Abrasion Resistance)"
          : "PTFE / PFA Lined Steel (Full pH Range, 15 kV Spark Tested)";
    return {
      primary: {
        product: bySlug("composite-lined"),
        matchLabel: "98% Duty Match · Chemical Barrier Standard",
        rationale:
          "ASTM F1545-15A fluoropolymer-lined steel delivers universal chemical immunity at a fraction of solid Hastelloy or Titanium cost, fabricated directly from your isometrics.",
        suggestedConfig: linerRec,
      },
      alternative: {
        product: bySlug("pipe-fittings-valves"),
        matchLabel: "Solid Alloy Alternative",
        rationale:
          "Where thermal shock, full vacuum at elevated temperature, or welded-only specs apply, PFP supplies complete solid exotic alloy packages.",
        suggestedConfig: "Duplex 2205 / 904L / Hastelloy C-276 Bulk Package",
      },
    };
  }

  if (media === "sour-gas") {
    const useBiMetal = pressure === "high" || pressure === "extreme" || temp === "high" || temp === "extreme";
    return {
      primary: {
        product: bySlug(useBiMetal ? "bi-metal" : "reinforced-thermoplastic"),
        matchLabel: "97% Duty Match · Sour Service Rated",
        rationale: useBiMetal
          ? "Metallurgically bonded (HRB/WOL) or mechanically lined Alloy 625 / 825 clad pipe delivers NACE MR0175 sour-gas integrity with carbon-steel structural strength."
          : "Spoolable RTP is completely immune to H₂S and CO₂ corrosion, eliminates field welding, and deploys rapidly for gathering lines up to 110 °C+.",
        suggestedConfig: useBiMetal
          ? "API 5LD Alloy 625 / 825 Clad Pipe + NACE MR0175 Fittings & Valves"
          : "Steel-Wire / Aramid Reinforced RTP (Up to 30 MPa, Swaged Connectors)",
      },
      alternative: {
        product: bySlug(useBiMetal ? "pipe-fittings-valves" : "bi-metal"),
        matchLabel: "Complementary / Alternative System",
        rationale: useBiMetal
          ? "Pair clad linepipe with solid Super Duplex / Inconel 625 valves, flanges, stud bolts and specialty forged tees under one Pipebase MDR."
          : "For higher temperatures (>110 °C) or larger bores (>DN300), transition to CRA Bi-Metal clad pipe.",
        suggestedConfig: useBiMetal
          ? "Super Duplex 2507 / Inconel 625 Valves, Flanges & Bolting"
          : "API 5LD Mechanically Lined or HRB Clad Pipe",
      },
    };
  }

  if (media === "seawater") {
    const fastRtp =
      (temp === "ambient" || temp === "mid") &&
      (priority === "fast-install" || priority === "corrosion") &&
      pressure !== "extreme";
    if (fastRtp) {
      return {
        primary: {
          product: bySlug("reinforced-thermoplastic"),
          matchLabel: "96% Duty Match · Zero-Corrosion Spoolable",
          rationale:
            "RTP eliminates chloride pitting and external soil corrosion on borefield, dewatering and produced-water lines while cutting field install time drastically.",
          suggestedConfig: "Spoolable RTP (DN50–DN300) with Swaged Flanged / Clamp Connectors",
        },
        alternative: {
          product: bySlug("linepipe-coating"),
          matchLabel: "Large-Bore Alternative (>DN300)",
          rationale:
            "For diameters above 12\" (DN300), Internal Primed FBE + 3LPE coated linepipe with IFJC robotic field-joint coating provides full seawater protection.",
          suggestedConfig: "API 5L Linepipe + Internal Primed FBE + IFJC Robot",
        },
      };
    }
    return {
      primary: {
        product: bySlug("pipe-fittings-valves"),
        matchLabel: "95% Duty Match · High-Chloride Marine Alloy",
        rationale:
          "Duplex 2205, Super Duplex 2507 and Titanium Grade 2 resist chloride stress-corrosion cracking and pitting across offshore, desalination and cooling water loops.",
        suggestedConfig: "Duplex 2205 / Super Duplex 2507 / Titanium Pipe, Fittings & Valves",
      },
      alternative: {
        product: bySlug("linepipe-coating"),
        matchLabel: "Coated Carbon Steel Alternative",
        rationale:
          "Internal Primed FBE (phenolic primer + post-cured FBE) coated carbon steel offers strong seawater corrosion protection at lower alloy CAPEX.",
        suggestedConfig: "Carbon Steel Linepipe + Internal Primed FBE + External 3LPE",
      },
    };
  }

  if (media === "heat-transfer") {
    return {
      primary: {
        product: bySlug("heat-exchangers"),
        matchLabel: "99% Duty Match · Custom & Replacement Units",
        rationale:
          "Complete ASME VIII / TEMA shell-and-tube exchangers, like-for-like shutdown replacement tube bundles, CNC tubesheets and exotic alloy tubing delivered with full MDRs.",
        suggestedConfig:
          priority === "shutdown"
            ? "Drop-In Replacement Tube Bundle + CNC Tubesheet (Duplex / Titanium / Hastelloy)"
            : "Complete Shell & Tube Heat Exchanger (ASME VIII / TEMA Class R)",
      },
      alternative: {
        product: bySlug("specialty-fabrication"),
        matchLabel: "Companion Fabrication Scope",
        rationale:
          "Consolidate interconnecting high-alloy spools, forged transition pieces and modular skids alongside your heat exchanger package.",
        suggestedConfig: "Modular Alloy Pipe Spooling & Pressure Equipment Fabrication",
      },
    };
  }

  if (media === "custom-fab") {
    return {
      primary: {
        product: bySlug("specialty-fabrication"),
        matchLabel: "98% Duty Match · Engineered to Drawing",
        rationale:
          "Bespoke equalateral/barred tees, wye pieces, subsea buckle arrestors, modular pipe spools and heavy-wall forgings manufactured to ASME, API and DNV codes.",
        suggestedConfig: "Custom Forged Fittings, Modular Spools & Subsea Structures (Full MDR)",
      },
      alternative: {
        product: bySlug("pipe-fittings-valves"),
        matchLabel: "Bulk MTO Consolidation",
        rationale:
          "Bundle your custom fabricated spools with matching bulk pipe, valves, flanges and stud bolts under a single Pipebase delivery schedule.",
        suggestedConfig: "Integrated Bulk PFV + Specialty Fabrication Package",
      },
    };
  }

  // Default: oil-gas-line
  const preferLinepipe = priority !== "shutdown" && pressure !== "low";
  return {
    primary: {
      product: bySlug(preferLinepipe ? "linepipe-coating" : "pipe-fittings-valves"),
      matchLabel: "97% Duty Match · Energy Infrastructure Standard",
      rationale: preferLinepipe
        ? "API 5L / DNV-ST-F101 seamless, LSAW or HFW linepipe with FBE, 3LPE/3LPP, Concrete Weight Coating, hot-induction bends and IFJC robotic field-joint protection."
        : "Complete bulk carbon steel, low-temp (A333 Gr.6 / A350 LF2), stainless and duplex piping, valves and flanges with rapid shutdown mobilisation.",
      suggestedConfig: preferLinepipe
        ? 'API 5L PSL2 Linepipe (2"–48") + 3LPE / FBE / CWC + Hot-Induction Bends'
        : "ASTM A106 Gr.B / A333 Gr.6 / Duplex Pipe, Valves, Flanges & Stud Bolts",
    },
    alternative: {
      product: bySlug(preferLinepipe ? "pipe-fittings-valves" : "linepipe-coating"),
      matchLabel: "Companion Package",
      rationale: preferLinepipe
        ? "Pair coated transmission linepipe with ANSI 150–2500 valves, weld-neck flanges, barred tees and bolting in one coordinated package."
        : "For long-distance coated transmission trunklines, specify API 5L / DNV linepipe with factory FBE/3LPE and CWC.",
      suggestedConfig: preferLinepipe
        ? "ANSI 600–2500 Valves, Flanges, Connectors & Bolting"
        : "API 5L Coated Linepipe + Cathodic Protection Anodes",
    },
  };
}

export default function SystemSelector() {
  const { addItem, openDrawer } = useRfq();
  const [media, setMedia] = useState<MediaId>("slurry");
  const [temp, setTemp] = useState<TempBand>("ambient");
  const [pressure, setPressure] = useState<PressureBand>("med");
  const [priority, setPriority] = useState<PriorityId>("wear");

  const rec = useMemo(() => scoreSystems(media, temp, pressure, priority), [media, temp, pressure, priority]);

  const mediaLabel = MEDIA_OPTIONS.find((m) => m.id === media)?.label || media;
  const tempLabel = TEMP_OPTIONS.find((t) => t.id === temp)?.label || temp;
  const pressureLabel = PRESSURE_OPTIONS.find((p) => p.id === pressure)?.label || pressure;
  const priorityLabel = PRIORITY_OPTIONS.find((p) => p.id === priority)?.label || priority;

  function addRecommendedToRfq(target: Recommendation) {
    addItem({
      title: target.product.title,
      category: "System Selector Match",
      specs: `${target.suggestedConfig} | Duty: ${mediaLabel}, ${tempLabel}, ${pressureLabel}, Priority: ${priorityLabel}`,
      qty: "TBC",
    });
  }

  return (
    <section className="v2-selector-section" id="selector">
      <div className="v2-container">
        <div className="v2-section-head">
          <span className="v2-eyebrow">Interactive Engineering Selector · Under 2 Minutes to Spec</span>
          <h2 className="v2-h2">
            Match Your Operating Duty to the <span className="v2-green">Right Piping System</span>
          </h2>
          <p className="v2-lead">
            Select your service media, operating envelope and project priority to get an immediate PFP system recommendation — then push the spec straight into an RFQ package.
          </p>
        </div>

        <div className="v2-selector-grid">
          {/* Left: Interactive Inputs */}
          <div className="v2-selector-inputs">
            <div className="v2-sel-group">
              <div className="v2-sel-label">
                <span className="v2-step-num">01</span> Service Media &amp; Application
              </div>
              <div className="v2-media-grid">
                {MEDIA_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`v2-media-btn${media === opt.id ? " active" : ""}`}
                    onClick={() => setMedia(opt.id)}
                  >
                    <strong>{opt.label}</strong>
                    <span>{opt.hint}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="v2-sel-two-col">
              <div className="v2-sel-group">
                <div className="v2-sel-label">
                  <span className="v2-step-num">02</span> Operating Temperature
                </div>
                <div className="v2-pill-wrap">
                  {TEMP_OPTIONS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`v2-pill-btn${temp === t.id ? " active" : ""}`}
                      onClick={() => setTemp(t.id)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="v2-sel-group">
                <div className="v2-sel-label">
                  <span className="v2-step-num">03</span> Design Pressure
                </div>
                <div className="v2-pill-wrap">
                  {PRESSURE_OPTIONS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`v2-pill-btn${pressure === p.id ? " active" : ""}`}
                      onClick={() => setPressure(p.id)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="v2-sel-group">
              <div className="v2-sel-label">
                <span className="v2-step-num">04</span> Primary Project Driver
              </div>
              <div className="v2-pill-wrap">
                {PRIORITY_OPTIONS.map((pr) => (
                  <button
                    key={pr.id}
                    type="button"
                    className={`v2-pill-btn${priority === pr.id ? " active" : ""}`}
                    onClick={() => setPriority(pr.id)}
                  >
                    {pr.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Engineering Recommendation */}
          <div className="v2-selector-output">
            <div className="v2-rec-primary">
              <div className="v2-rec-top">
                <span className="v2-match-badge">{rec.primary.matchLabel}</span>
                <span className="v2-rec-tag">Recommended System</span>
              </div>
              <h3 className="v2-rec-title">{rec.primary.product.title}</h3>
              <div className="v2-rec-config">{rec.primary.suggestedConfig}</div>
              <p className="v2-rec-rationale">{rec.primary.rationale}</p>

              <div className="v2-rec-specs">
                <div>
                  <span>Sizes</span>
                  <strong>{rec.primary.product.keySpecs.sizes}</strong>
                </div>
                <div>
                  <span>Pressure</span>
                  <strong>{rec.primary.product.keySpecs.pressure}</strong>
                </div>
                <div>
                  <span>Temperature</span>
                  <strong>{rec.primary.product.keySpecs.temperature}</strong>
                </div>
                <div>
                  <span>Standards</span>
                  <strong>{rec.primary.product.keySpecs.standards}</strong>
                </div>
              </div>

              <div className="v2-rec-actions">
                <button
                  type="button"
                  className="v2-btn-primary"
                  onClick={() => {
                    addRecommendedToRfq(rec.primary);
                    openDrawer();
                  }}
                >
                  + Add Spec to RFQ Package
                </button>
                <Link href={rec.primary.product.href} className="v2-btn-secondary">
                  Full Technical Spec →
                </Link>
              </div>
            </div>

            <div className="v2-rec-alt">
              <div className="v2-rec-alt-head">
                <span className="v2-alt-label">{rec.alternative.matchLabel}</span>
                <Link href={rec.alternative.product.href} className="v2-alt-link">
                  View system →
                </Link>
              </div>
              <h4>{rec.alternative.product.title}</h4>
              <p>{rec.alternative.rationale}</p>
              <div className="v2-rec-alt-foot">
                <span>{rec.alternative.suggestedConfig}</span>
                <button
                  type="button"
                  className="v2-link-btn"
                  onClick={() => addRecommendedToRfq(rec.alternative)}
                >
                  + Add to RFQ
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
