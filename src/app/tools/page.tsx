"use client";

import React, { Suspense, useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useRfq } from "../components/RfqContext";
import {
  SCHEDULES,
  ScheduleKey,
  PIPE_DATA,
  COMMON_NPS_QUICK,
  ALLOY_GRADES,
  WEAR_BENCHMARKS,
  LINER_MATRIX,
  MediaCategory,
  calcPipeMassPerM,
  calcInternalVolumeLPerM,
  calcBarlowPressureMpa,
} from "@/lib/pipeData";

type ToolTab = "calculator" | "schedule" | "wear" | "liner";

function parseToolTab(raw: string | null): ToolTab {
  if (raw === "calculator" || raw === "schedule" || raw === "wear" || raw === "liner") {
    return raw;
  }
  return "calculator";
}

const MEDIA_LABELS: { id: MediaCategory; label: string }[] = [
  { id: "strong-acids", label: "Strong Acids (H₂SO₄, HCl, HNO₃)" },
  { id: "caustics", label: "Caustics & Alkalis (NaOH)" },
  { id: "solvents", label: "Organic & Chlorinated Solvents" },
  { id: "abrasive-slurry", label: "Abrasive Chemical Slurry" },
  { id: "high-purity", label: "High-Purity Chemical Process" },
  { id: "seawater-brine", label: "Seawater / High-Chloride Brine" },
];

export default function ToolsPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#06111c" }} />}>
      <ToolsPageContent />
    </Suspense>
  );
}

function ToolsPageContent() {
  const { addItem, openDrawer } = useRfq();
  const searchParams = useSearchParams();
  const urlTab = parseToolTab(searchParams.get("tab"));
  const [tabOverride, setTabOverride] = useState<{ base: ToolTab; tab: ToolTab } | null>(null);
  const activeTab: ToolTab = tabOverride && tabOverride.base === urlTab ? tabOverride.tab : urlTab;
  const setActiveTab = (tab: ToolTab) => setTabOverride({ base: urlTab, tab });

  /* ── TAB 1: Multi-Alloy Weight, Barlow Pressure & CWC Calculator ── */
  const [alloyId, setAlloyId] = useState(ALLOY_GRADES[0].id);
  const [od, setOd] = useState("219.08");
  const [wt, setWt] = useState("8.18");
  const [length, setLength] = useState("12");
  const [qty, setQty] = useState("10");
  const [jointFactor, setJointFactor] = useState("1.0");
  const [selectedNps, setSelectedNps] = useState<number | null>(6); // 8"
  const [cwcEnabled, setCwcEnabled] = useState(false);
  const [cwcThickness, setCwcThickness] = useState("40");
  const [cwcDensity, setCwcDensity] = useState("3040");
  const [cwcCutback, setCwcCutback] = useState("300");

  const alloy = useMemo(() => ALLOY_GRADES.find((a) => a.id === alloyId) || ALLOY_GRADES[0], [alloyId]);

  const calcResult = useMemo(() => {
    const D = parseFloat(od);
    const t = parseFloat(wt);
    const L = parseFloat(length) || 1;
    const Q = parseInt(qty, 10) || 1;
    const E = parseFloat(jointFactor) || 1.0;
    if (!D || !t || D <= 0 || t <= 0 || t >= D / 2) return null;

    const idMm = Math.round((D - 2 * t) * 100) / 100;
    const massPerM = calcPipeMassPerM(D, t, alloy.densityKgM3);
    const totalLength = Math.round(L * Q * 100) / 100;
    const totalMass = Math.round(massPerM * totalLength * 100) / 100;
    const volLPerM = calcInternalVolumeLPerM(D, t);
    const barlowMpa = calcBarlowPressureMpa(D, t, alloy.allowableStressMpa, E);

    let concreteMassPerM: number | undefined;
    let concreteTotalMass: number | undefined;
    let coatedLength: number | undefined;
    let combinedMassPerM: number | undefined;
    let combinedTotalMass: number | undefined;

    if (cwcEnabled) {
      const cwcT = parseFloat(cwcThickness);
      const rho = parseFloat(cwcDensity);
      if (cwcT > 0 && rho > 0) {
        const odP = D / 1000;
        const odC = (D + 2 * cwcT) / 1000;
        concreteMassPerM = Math.round((Math.PI / 4) * (odC * odC - odP * odP) * rho * 100) / 100;
        const cutbackMm = parseFloat(cwcCutback) || 0;
        const coatedLengthPerJoint = Math.max(L - (2 * cutbackMm) / 1000, 0);
        coatedLength = Math.round(coatedLengthPerJoint * Q * 100) / 100;
        concreteTotalMass = Math.round(concreteMassPerM * coatedLength * 100) / 100;
        combinedMassPerM = Math.round((massPerM + concreteMassPerM) * 100) / 100;
        combinedTotalMass = Math.round((totalMass + concreteTotalMass) * 100) / 100;
      }
    }

    return {
      idMm,
      massPerM,
      totalMass,
      totalLength,
      volLPerM,
      barlowMpa,
      concreteMassPerM,
      concreteTotalMass,
      coatedLength,
      combinedMassPerM,
      combinedTotalMass,
    };
  }, [od, wt, length, qty, jointFactor, alloy, cwcEnabled, cwcThickness, cwcDensity, cwcCutback]);

  /* ── TAB 2: Interactive ASME Schedule Matrix ── */
  const [sizeFilter, setSizeFilter] = useState<"ALL" | "SMALL" | "MID" | "LARGE">("ALL");
  const [schedFilter, setSchedFilter] = useState<"ALL" | "COMMON">("COMMON");
  const [selectedCell, setSelectedCell] = useState<{ nps: string; dn: number; od: number; sched: ScheduleKey; wt: number } | null>({
    nps: '8"',
    dn: 200,
    od: 219.08,
    sched: "40",
    wt: 8.18,
  });

  const filteredData = useMemo(() => {
    if (sizeFilter === "SMALL") return PIPE_DATA.filter((r) => r.od <= 60.33);
    if (sizeFilter === "MID") return PIPE_DATA.filter((r) => r.od > 60.33 && r.od <= 323.85);
    if (sizeFilter === "LARGE") return PIPE_DATA.filter((r) => r.od > 323.85);
    return PIPE_DATA;
  }, [sizeFilter]);

  const visibleSchedules: ScheduleKey[] = useMemo(() => {
    if (schedFilter === "COMMON") return ["10S", "STD", "40", "XS", "80", "160", "XXS"];
    return [...SCHEDULES];
  }, [schedFilter]);

  /* ── TAB 3: PFP-RX Wear-Life & ROI Estimator ── */
  const [wearBenchmarkId, setWearBenchmarkId] = useState<"tailings" | "concentrate">("concentrate");
  const [currentMat, setCurrentMat] = useState<"X65 Steel" | "HDPE" | "UHMWPE" | "PU / Rubber">("X65 Steel");
  const [currentLifeMonths, setCurrentLifeMonths] = useState("12");
  const [horizonYears, setHorizonYears] = useState("10");

  const wearBench = WEAR_BENCHMARKS.find((b) => b.id === wearBenchmarkId) || WEAR_BENCHMARKS[0];
  const wearAnalysis = useMemo(() => {
    const pfpWear = wearBench.endWearMm["PFP-RX POE"];
    const baseWear = wearBench.endWearMm[currentMat];
    const lifeMultiplier = Math.round((baseWear / pfpWear) * 10) / 10;
    const baseMonths = Math.max(1, parseFloat(currentLifeMonths) || 12);
    const years = Math.max(1, parseFloat(horizonYears) || 10);
    const pfpLifeMonths = Math.round(baseMonths * lifeMultiplier);
    const baseChangeouts = Math.max(0, Math.floor((years * 12) / baseMonths) - 1);
    const pfpChangeouts = Math.max(0, Math.floor((years * 12) / pfpLifeMonths) - 1);
    const changeoutsAvoided = Math.max(0, baseChangeouts - pfpChangeouts);
    return { pfpWear, baseWear, lifeMultiplier, pfpLifeMonths, baseChangeouts, pfpChangeouts, changeoutsAvoided };
  }, [wearBench, currentMat, currentLifeMonths, horizonYears]);

  /* ── TAB 4: Fluoropolymer Chemical & Temp Selector ── */
  const [selectedMedia, setSelectedMedia] = useState<MediaCategory>("strong-acids");
  const [operatingTemp, setOperatingTemp] = useState(120);

  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="v2-subhero">
        <div className="v2-blueprint-grid" aria-hidden="true" />
        <div className="v2-container">
          <div className="v2-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Engineering Tools</span>
          </div>
          <span className="v2-eyebrow">Australian Piping Engineering Suite</span>
          <h1 className="v2-subhero-title">
            Calculators &amp; Selection Tools — <span className="v2-green">Wired to Your RFQ</span>
          </h1>
          <p className="v2-subhero-lead">
            Multi-alloy pipe weight &amp; Barlow pressure checks, interactive ASME B36.10M/B36.19M schedules, PFP-RX slurry wear-life modelling and fluoropolymer liner selection. Push any calculated spec directly into your RFQ package.
          </p>

          {/* 4-TAB WORKBENCH BAR */}
          <div className="v2-tool-tabs" role="tablist" aria-label="Engineering tool selector">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "calculator"}
              className={`v2-tool-tab${activeTab === "calculator" ? " active" : ""}`}
              onClick={() => setActiveTab("calculator")}
            >
              <span>01</span> Multi-Alloy Weight &amp; Barlow
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "schedule"}
              className={`v2-tool-tab${activeTab === "schedule" ? " active" : ""}`}
              onClick={() => setActiveTab("schedule")}
            >
              <span>02</span> ASME Schedule Matrix
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "wear"}
              className={`v2-tool-tab${activeTab === "wear" ? " active" : ""}`}
              onClick={() => setActiveTab("wear")}
            >
              <span>03</span> PFP-RX Wear-Life Estimator
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "liner"}
              className={`v2-tool-tab${activeTab === "liner" ? " active" : ""}`}
              onClick={() => setActiveTab("liner")}
            >
              <span>04</span> Fluoropolymer Liner Selector
            </button>
          </div>
        </div>
      </section>

      {/* ACTIVE TOOL BODY */}
      <section className="v2-tool-stage">
        <div className="v2-container">
          {/* ── TAB 1: MULTI-ALLOY CALCULATOR ── */}
          {activeTab === "calculator" && (
            <div className="v2-calc-layout">
              <div className="v2-tool-panel">
                <div className="v2-panel-head">
                  <h2>Multi-Alloy Pipe Weight, Barlow Pressure &amp; CWC</h2>
                  <p>
                    Real-time engineering calculation using exact alloy density (<code>M = π(D−t)·t·ρ / 10⁶</code>) and preliminary ASME B31.3 Barlow internal pressure (with 12.5% mill wall tolerance).
                  </p>
                </div>

                <div className="v2-field">
                  <label htmlFor="calc-alloy">Material / Alloy Grade</label>
                  <select id="calc-alloy" value={alloyId} onChange={(e) => setAlloyId(e.target.value)}>
                    {ALLOY_GRADES.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.name} · {g.spec} ({g.densityKgM3} kg/m³)
                      </option>
                    ))}
                  </select>
                  <span className="v2-field-hint">
                    {alloy.note} · Indicative ambient allowable stress S = {alloy.allowableStressMpa} MPa · Max ~{alloy.maxTempC} °C
                  </span>
                </div>

                <div className="v2-field">
                  <label>Quick Select Nominal Pipe Size (NPS)</label>
                  <div className="v2-nps-chips">
                    {COMMON_NPS_QUICK.map((s, i) => (
                      <button
                        key={s.label}
                        type="button"
                        className={`v2-nps-chip${selectedNps === i ? " active" : ""}`}
                        onClick={() => {
                          setSelectedNps(i);
                          setOd(s.od.toFixed(2));
                        }}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="v2-field-row">
                  <div className="v2-field">
                    <label htmlFor="t-od">Outside Diameter — OD (mm)</label>
                    <input
                      id="t-od"
                      type="number"
                      step="0.01"
                      value={od}
                      onChange={(e) => {
                        setOd(e.target.value);
                        setSelectedNps(null);
                      }}
                    />
                  </div>
                  <div className="v2-field">
                    <label htmlFor="t-wt">Wall Thickness — t (mm)</label>
                    <input id="t-wt" type="number" step="0.01" value={wt} onChange={(e) => setWt(e.target.value)} />
                  </div>
                </div>

                <div className="v2-field-row v2-field-row-3">
                  <div className="v2-field">
                    <label htmlFor="t-len">Joint Length (m)</label>
                    <input id="t-len" type="number" step="0.1" value={length} onChange={(e) => setLength(e.target.value)} />
                  </div>
                  <div className="v2-field">
                    <label htmlFor="t-qty">Quantity (joints)</label>
                    <input id="t-qty" type="number" step="1" min="1" value={qty} onChange={(e) => setQty(e.target.value)} />
                  </div>
                  <div className="v2-field">
                    <label htmlFor="t-jf">Weld Joint Factor (E)</label>
                    <select id="t-jf" value={jointFactor} onChange={(e) => setJointFactor(e.target.value)}>
                      <option value="1.0">1.00 — Seamless / 100% RT</option>
                      <option value="0.85">0.85 — ERW / Welded</option>
                      <option value="0.80">0.80 — Spot RT</option>
                    </select>
                  </div>
                </div>

                <div className="v2-cwc-box">
                  <label className="v2-checkbox-row">
                    <input type="checkbox" checked={cwcEnabled} onChange={(e) => setCwcEnabled(e.target.checked)} />
                    <strong>Include Concrete Weight Coating (CWC) Estimator</strong>
                  </label>

                  {cwcEnabled && (
                    <div className="v2-field-row v2-field-row-3" style={{ marginTop: 14 }}>
                      <div className="v2-field">
                        <label htmlFor="t-cwc-t">CWC Thickness (mm)</label>
                        <input id="t-cwc-t" type="number" value={cwcThickness} onChange={(e) => setCwcThickness(e.target.value)} />
                      </div>
                      <div className="v2-field">
                        <label htmlFor="t-cwc-d">Concrete Density (kg/m³)</label>
                        <input id="t-cwc-d" type="number" value={cwcDensity} onChange={(e) => setCwcDensity(e.target.value)} />
                      </div>
                      <div className="v2-field">
                        <label htmlFor="t-cwc-cb">Cutback / End (mm)</label>
                        <input id="t-cwc-cb" type="number" value={cwcCutback} onChange={(e) => setCwcCutback(e.target.value)} />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Live Output Card */}
              <div className="v2-result-panel">
                <span className="v2-eyebrow">Live Engineering Output</span>
                <h3>{alloy.name}</h3>
                <p className="v2-result-sub">
                  OD {od || "—"} mm × WT {wt || "—"} mm · {alloy.spec}
                </p>

                {calcResult ? (
                  <>
                    <div className="v2-result-kpis">
                      <div className="v2-kpi-box v2-kpi-accent">
                        <span>Bare Pipe Mass</span>
                        <strong>{calcResult.massPerM.toFixed(2)} kg/m</strong>
                      </div>
                      <div className="v2-kpi-box">
                        <span>Total Package Mass ({calcResult.totalLength} m)</span>
                        <strong>
                          {(calcResult.totalMass / 1000).toFixed(2)} t
                          <small> ({calcResult.totalMass.toLocaleString()} kg)</small>
                        </strong>
                      </div>
                      <div className="v2-kpi-box">
                        <span>Bore ID &amp; Fluid Volume</span>
                        <strong>
                          {calcResult.idMm} mm · {calcResult.volLPerM} L/m
                        </strong>
                      </div>
                      <div className="v2-kpi-box">
                        <span>Indicative Barlow Pressure</span>
                        <strong>
                          {calcResult.barlowMpa} MPa
                          <small> ({Math.round(calcResult.barlowMpa * 145.038)} psi)</small>
                        </strong>
                      </div>
                    </div>

                    {calcResult.concreteMassPerM !== undefined && (
                      <div className="v2-cwc-results">
                        <h4>Concrete Weight Coating Summary</h4>
                        <div className="v2-cwc-row">
                          <span>Concrete Mass / metre</span>
                          <strong>{calcResult.concreteMassPerM.toFixed(2)} kg/m</strong>
                        </div>
                        <div className="v2-cwc-row">
                          <span>Coated Length ({cwcCutback} mm cutback/end)</span>
                          <strong>{calcResult.coatedLength} m</strong>
                        </div>
                        <div className="v2-cwc-row v2-cwc-total">
                          <span>Combined Steel + CWC Total</span>
                          <strong>
                            {((calcResult.combinedTotalMass || 0) / 1000).toFixed(2)} t ({calcResult.combinedMassPerM} kg/m)
                          </strong>
                        </div>
                      </div>
                    )}

                    <div className="v2-result-actions">
                      <button
                        type="button"
                        className="v2-btn-primary v2-btn-full"
                        onClick={() => {
                          const cwcNote = calcResult.concreteMassPerM
                            ? ` + CWC ${cwcThickness}mm (${cwcDensity} kg/m³)`
                            : "";
                          addItem({
                            title: `Pipe — OD ${od} mm × WT ${wt} mm (${alloy.name})`,
                            category: "Engineering Calculator",
                            specs: `${alloy.spec} · ${calcResult.massPerM} kg/m · Total ${((calcResult.combinedTotalMass ?? calcResult.totalMass) / 1000).toFixed(2)} t${cwcNote}`,
                            qty: `${calcResult.totalLength} m (${qty} × ${length} m)`,
                          });
                          openDrawer();
                        }}
                      >
                        + Push Line Item to RFQ Package
                      </button>
                    </div>

                    <p className="v2-disclaimer">
                      Preliminary sizing estimate at ambient temperature using 12.5% mill tolerance. Final wall thickness must be verified by a qualified piping engineer per ASME B31.3 / B31.8 / AS 2885.
                    </p>
                  </>
                ) : (
                  <div className="v2-empty-rfq">Enter a valid Outside Diameter and Wall Thickness (WT &lt; OD / 2) to calculate.</div>
                )}
              </div>
            </div>
          )}

          {/* ── TAB 2: INTERACTIVE ASME SCHEDULE MATRIX ── */}
          {activeTab === "schedule" && (
            <div className="v2-matrix-wrap">
              <div className="v2-matrix-controls">
                <div>
                  <h2>Interactive ASME B36.10M / B36.19M Pipe Schedule Matrix</h2>
                  <p>Click any cell to inspect OD, bore ID, wall thickness, multi-alloy kg/m and push directly to your RFQ.</p>
                </div>

                <div className="v2-matrix-filters">
                  <select value={alloyId} onChange={(e) => setAlloyId(e.target.value)} aria-label="Select alloy for schedule weight">
                    {ALLOY_GRADES.map((g) => (
                      <option key={g.id} value={g.id}>
                        Weight as: {g.name}
                      </option>
                    ))}
                  </select>
                  <div className="v2-pill-wrap">
                    {(["ALL", "SMALL", "MID", "LARGE"] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        className={`v2-pill-btn${sizeFilter === f ? " active" : ""}`}
                        onClick={() => setSizeFilter(f)}
                      >
                        {f === "ALL" ? "All Sizes" : f === "SMALL" ? '≤ 2"' : f === "MID" ? '2½"–12"' : '14"–48"'}
                      </button>
                    ))}
                  </div>
                  <div className="v2-pill-wrap">
                    <button
                      type="button"
                      className={`v2-pill-btn${schedFilter === "COMMON" ? " active" : ""}`}
                      onClick={() => setSchedFilter("COMMON")}
                    >
                      Common Schedules
                    </button>
                    <button
                      type="button"
                      className={`v2-pill-btn${schedFilter === "ALL" ? " active" : ""}`}
                      onClick={() => setSchedFilter("ALL")}
                    >
                      All 15 Schedules
                    </button>
                  </div>
                </div>
              </div>

              {/* Sticky Inspection Bar */}
              {selectedCell && (
                <div className="v2-cell-inspector">
                  <div className="v2-cell-stats">
                    <div>
                      <span>Selected Size</span>
                      <strong>
                        NPS {selectedCell.nps} (DN{selectedCell.dn}) · SCH {selectedCell.sched}
                      </strong>
                    </div>
                    <div>
                      <span>OD / WT / ID</span>
                      <strong>
                        {selectedCell.od.toFixed(2)} / {selectedCell.wt.toFixed(2)} / {(selectedCell.od - 2 * selectedCell.wt).toFixed(2)} mm
                      </strong>
                    </div>
                    <div>
                      <span>Mass ({alloy.name.split(" ")[0]})</span>
                      <strong>{calcPipeMassPerM(selectedCell.od, selectedCell.wt, alloy.densityKgM3).toFixed(2)} kg/m</strong>
                    </div>
                    <div>
                      <span>Internal Volume</span>
                      <strong>{calcInternalVolumeLPerM(selectedCell.od, selectedCell.wt).toFixed(2)} L/m</strong>
                    </div>
                  </div>
                  <div className="v2-cell-actions">
                    <button
                      type="button"
                      className="v2-btn-secondary-sm"
                      onClick={() => {
                        setOd(selectedCell.od.toFixed(2));
                        setWt(selectedCell.wt.toFixed(2));
                        setActiveTab("calculator");
                      }}
                    >
                      Load in Calculator
                    </button>
                    <button
                      type="button"
                      className="v2-btn-primary-sm"
                      onClick={() => {
                        const mass = calcPipeMassPerM(selectedCell.od, selectedCell.wt, alloy.densityKgM3);
                        addItem({
                          title: `NPS ${selectedCell.nps} (DN${selectedCell.dn}) SCH ${selectedCell.sched} — ${alloy.name}`,
                          category: "ASME Schedule Matrix",
                          specs: `OD ${selectedCell.od} mm × WT ${selectedCell.wt} mm · ${alloy.spec} · ${mass} kg/m`,
                          qty: "TBC",
                        });
                      }}
                    >
                      + Add to RFQ
                    </button>
                  </div>
                </div>
              )}

              <div className="v2-table-scroll">
                <table className="v2-asme-table">
                  <thead>
                    <tr>
                      <th>NPS</th>
                      <th>DN</th>
                      <th>OD (mm)</th>
                      {visibleSchedules.map((sc) => (
                        <th key={sc}>{sc}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((row) => (
                      <tr key={row.nps}>
                        <td className="v2-td-nps">{row.nps}</td>
                        <td className="v2-td-dn">{row.dn}</td>
                        <td className="v2-td-od">{row.od.toFixed(2)}</td>
                        {visibleSchedules.map((sc) => {
                          const val = row.wt[sc];
                          const isSelected = selectedCell?.nps === row.nps && selectedCell?.sched === sc;
                          return (
                            <td key={sc} className={val ? `v2-td-cell${isSelected ? " selected" : ""}` : "v2-td-empty"}>
                              {val ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedCell({ nps: row.nps, dn: row.dn, od: row.od, sched: sc, wt: val })
                                  }
                                >
                                  {val.toFixed(2)}
                                </button>
                              ) : (
                                "—"
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── TAB 3: PFP-RX SLURRY WEAR-LIFE & ROI ESTIMATOR ── */}
          {activeTab === "wear" && (
            <div className="v2-calc-layout">
              <div className="v2-tool-panel">
                <div className="v2-panel-head">
                  <h2>PFP-RX Slurry Wear-Life &amp; Replacement Estimator</h2>
                  <p>
                    Modelled directly from PFP&apos;s Ring Rope Abrasion laboratory test datasets comparing <strong>PFP-RX POE</strong> against X65 carbon steel, HDPE, UHMWPE and rubber/PU linings.
                  </p>
                </div>

                <div className="v2-field">
                  <label>Slurry Test Benchmark</label>
                  <div className="v2-pill-wrap">
                    {WEAR_BENCHMARKS.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        className={`v2-pill-btn${wearBenchmarkId === b.id ? " active" : ""}`}
                        onClick={() => setWearBenchmarkId(b.id)}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                  <span className="v2-field-hint">{wearBench.testDesc}</span>
                </div>

                <div className="v2-field">
                  <label>Your Current Pipe / Liner Material</label>
                  <div className="v2-pill-wrap">
                    {(["X65 Steel", "HDPE", "UHMWPE", "PU / Rubber"] as const).map((mat) => (
                      <button
                        key={mat}
                        type="button"
                        className={`v2-pill-btn${currentMat === mat ? " active" : ""}`}
                        onClick={() => setCurrentMat(mat)}
                      >
                        {mat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="v2-field-row">
                  <div className="v2-field">
                    <label htmlFor="w-months">Current Pipe Service Life (months)</label>
                    <input
                      id="w-months"
                      type="number"
                      min="1"
                      max="240"
                      value={currentLifeMonths}
                      onChange={(e) => setCurrentLifeMonths(e.target.value)}
                    />
                  </div>
                  <div className="v2-field">
                    <label htmlFor="w-years">Mine / Asset Horizon (years)</label>
                    <input
                      id="w-years"
                      type="number"
                      min="1"
                      max="40"
                      value={horizonYears}
                      onChange={(e) => setHorizonYears(e.target.value)}
                    />
                  </div>
                </div>

                {/* Visual Wear Loss Bar Comparison */}
                <div className="v2-wear-bars">
                  <h4>Lab Ring Rope Wear Loss Comparison (Lower = Better)</h4>
                  {(Object.entries(wearBench.endWearMm) as [string, number][]).map(([name, val]) => {
                    const maxVal = Math.max(...Object.values(wearBench.endWearMm));
                    const pct = Math.round((val / maxVal) * 100);
                    const isPfp = name === "PFP-RX POE";
                    const isCurrent = name === currentMat;
                    return (
                      <div key={name} className={`v2-wear-bar-row${isPfp ? " is-pfp" : isCurrent ? " is-cur" : ""}`}>
                        <span className="v2-wear-name">{name}</span>
                        <div className="v2-wear-track">
                          <div className="v2-wear-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <strong className="v2-wear-val">{val.toFixed(2)} mm</strong>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="v2-result-panel">
                <span className="v2-eyebrow">Estimated Wear-Life Impact</span>
                <h3>PFP-RX POE vs. {currentMat}</h3>
                <p className="v2-result-sub">{wearBench.baselineComparisonNote}</p>

                <div className="v2-result-kpis">
                  <div className="v2-kpi-box v2-kpi-accent">
                    <span>Lab Wear-Life Ratio</span>
                    <strong>{wearAnalysis.lifeMultiplier}× Longer</strong>
                  </div>
                  <div className="v2-kpi-box">
                    <span>Projected PFP-RX Life</span>
                    <strong>
                      {wearAnalysis.pfpLifeMonths} months
                      <small> ({(wearAnalysis.pfpLifeMonths / 12).toFixed(1)} yrs)</small>
                    </strong>
                  </div>
                  <div className="v2-kpi-box">
                    <span>Changeouts Avoided ({horizonYears} yrs)</span>
                    <strong>
                      {wearAnalysis.changeoutsAvoided} shutdowns
                      <small>
                        {" "}
                        ({wearAnalysis.baseChangeouts} → {wearAnalysis.pfpChangeouts})
                      </small>
                    </strong>
                  </div>
                  <div className="v2-kpi-box">
                    <span>Test Wear Loss</span>
                    <strong>
                      {wearAnalysis.pfpWear} mm vs {wearAnalysis.baseWear} mm
                    </strong>
                  </div>
                </div>

                <div className="v2-result-actions">
                  <button
                    type="button"
                    className="v2-btn-primary v2-btn-full"
                    onClick={() => {
                      addItem({
                        title: "PFP-RX Wear Resistant Piping — Slurry Upgrade Review",
                        category: "PFP-RX Wear Estimator",
                        specs: `Replacing ${currentMat} (${currentLifeMonths} mo life) · Benchmark: ${wearBench.label} · Est. ${wearAnalysis.lifeMultiplier}× life (${wearAnalysis.changeoutsAvoided} changeouts avoided over ${horizonYears} yrs)`,
                        qty: "TBC",
                      });
                      openDrawer();
                    }}
                  >
                    + Request PFP-RX Engineering Review in RFQ
                  </button>
                  <Link href="/products/pfp-rx-abrasion" className="v2-btn-secondary v2-btn-full" style={{ textAlign: "center" }}>
                    View Full PFP-RX Product Range &amp; Brochure →
                  </Link>
                </div>

                <p className="v2-disclaimer">
                  Indicative ratio derived from Ring Rope Abrasion laboratory testing. Actual field wear depends on slurry PSD, velocity, solids concentration, pH and elbow geometry.
                </p>
              </div>
            </div>
          )}

          {/* ── TAB 4: FLUOROPOLYMER LINING CHEMICAL & TEMP SELECTOR ── */}
          {activeTab === "liner" && (
            <div className="v2-liner-stage">
              <div className="v2-tool-panel">
                <div className="v2-panel-head">
                  <h2>ASTM F1545 Fluoropolymer &amp; Thermoplastic Liner Selector</h2>
                  <p>
                    Filter PFP&apos;s lined steel piping systems (PTFE, PFA, ETFE, PVDF, PP, HDPE) by chemical service and operating temperature.
                  </p>
                </div>

                <div className="v2-liner-controls">
                  <div className="v2-field">
                    <label>Chemical / Service Media</label>
                    <div className="v2-pill-wrap">
                      {MEDIA_LABELS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          className={`v2-pill-btn${selectedMedia === m.id ? " active" : ""}`}
                          onClick={() => setSelectedMedia(m.id)}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="v2-field">
                    <label htmlFor="liner-temp">
                      Design Operating Temperature: <strong className="v2-green">{operatingTemp} °C</strong>
                    </label>
                    <input
                      id="liner-temp"
                      type="range"
                      min={-40}
                      max={220}
                      step={5}
                      value={operatingTemp}
                      onChange={(e) => setOperatingTemp(Number(e.target.value))}
                      className="v2-range"
                    />
                    <div className="v2-range-scale">
                      <span>-40 °C</span>
                      <span>80 °C</span>
                      <span>135 °C</span>
                      <span>200 °C</span>
                      <span>220 °C</span>
                    </div>
                  </div>
                </div>

                {operatingTemp > 200 && (
                  <div className="v2-urgent-alert" style={{ marginTop: 16 }}>
                    <strong>Above 200 °C Fluoropolymer Envelope:</strong> Consider solid exotic alloys (Hastelloy C-276, Inconel 625, Titanium) or CRA Bi-Metal clad piping.
                  </div>
                )}

                <div className="v2-liner-grid">
                  {LINER_MATRIX.map((liner) => {
                    const tempOk = operatingTemp >= liner.minTempC && operatingTemp <= liner.maxTempC;
                    const chemCompat = liner.compat[selectedMedia];
                    const statusLabel = !tempOk
                      ? `Exceeds Max (${liner.maxTempC} °C)`
                      : chemCompat;
                    const statusTone = !tempOk
                      ? "fail"
                      : chemCompat === "Recommended"
                        ? "rec"
                        : chemCompat === "Suitable"
                          ? "ok"
                          : "warn";

                    return (
                      <div key={liner.code} className={`v2-liner-card v2-liner-${statusTone}`}>
                        <div className="v2-liner-top">
                          <div>
                            <h3>{liner.code}</h3>
                            <span className="v2-liner-sub">{liner.fullName}</span>
                          </div>
                          <span className={`v2-status-pill v2-status-${statusTone}`}>{statusLabel}</span>
                        </div>
                        <p>{liner.summary}</p>
                        <div className="v2-liner-specs">
                          <div>
                            <span>Sizes</span>
                            <strong>{liner.sizeRange}</strong>
                          </div>
                          <div>
                            <span>Class</span>
                            <strong>{liner.pressureClass}</strong>
                          </div>
                          <div>
                            <span>Temp Envelope</span>
                            <strong>
                              {liner.minTempC} °C to +{liner.maxTempC} °C
                            </strong>
                          </div>
                          <div>
                            <span>Abrasion</span>
                            <strong>{liner.abrasionRating}</strong>
                          </div>
                        </div>
                        <button
                          type="button"
                          className={statusTone === "rec" ? "v2-btn-primary-sm v2-btn-full" : "v2-btn-secondary-sm v2-btn-full"}
                          disabled={!tempOk}
                          onClick={() => {
                            const mediaName = MEDIA_LABELS.find((m) => m.id === selectedMedia)?.label || selectedMedia;
                            addItem({
                              title: `${liner.code} Lined Steel Piping System`,
                              category: "Fluoropolymer Selector",
                              specs: `${liner.fullName} · ${liner.sizeRange} · ${liner.pressureClass} · Duty: ${mediaName} @ ${operatingTemp} °C`,
                              qty: "TBC",
                            });
                            openDrawer();
                          }}
                        >
                          {tempOk ? `+ Add ${liner.code} System to RFQ` : "Outside Temp Envelope"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
