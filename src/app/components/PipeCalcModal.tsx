"use client";

import { useState } from "react";
import {
  ALLOY_GRADES,
  COMMON_NPS_QUICK,
  calcPipeMassPerM,
  calcBarlowPressureMpa,
  calcInternalVolumeLPerM,
} from "@/lib/pipeData";
import { useRfq } from "./RfqContext";

export default function PipeCalcModal({ onClose }: { onClose: () => void }) {
  const { addItem, openDrawer } = useRfq();
  const [alloyId, setAlloyId] = useState(ALLOY_GRADES[1].id); // Default API 5L X65 for Linepipe page
  const [od, setOd] = useState("");
  const [wt, setWt] = useState("");
  const [length, setLength] = useState("12");
  const [qty, setQty] = useState("1");
  const [selectedNps, setSelectedNps] = useState<number | null>(null);
  const [cwcEnabled, setCwcEnabled] = useState(false);
  const [cwcThickness, setCwcThickness] = useState("");
  const [cwcDensity, setCwcDensity] = useState("3040");
  const [cwcCutback, setCwcCutback] = useState("300");
  const [result, setResult] = useState<{
    massPerM: number;
    totalMass: number;
    totalLength: number;
    barlowMpa: number;
    volLPerM: number;
    concreteMassPerM?: number;
    concreteTotalMass?: number;
    coatedLength?: number;
    combinedMassPerM?: number;
    combinedTotalMass?: number;
  } | null>(null);

  const alloy = ALLOY_GRADES.find((a) => a.id === alloyId) || ALLOY_GRADES[0];

  function calculate() {
    const D = parseFloat(od);
    const t = parseFloat(wt);
    const L = parseFloat(length) || 1;
    const Q = parseInt(qty) || 1;
    if (!D || !t || D <= 0 || t <= 0 || t >= D / 2) return;

    const massPerM = calcPipeMassPerM(D, t, alloy.densityKgM3);
    const totalLength = Math.round(L * Q * 100) / 100;
    const totalMass = Math.round(massPerM * totalLength * 100) / 100;
    const barlowMpa = calcBarlowPressureMpa(D, t, alloy.allowableStressMpa, 1.0);
    const volLPerM = calcInternalVolumeLPerM(D, t);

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

    setResult({
      massPerM,
      totalMass,
      totalLength,
      barlowMpa,
      volLPerM,
      concreteMassPerM,
      concreteTotalMass,
      coatedLength,
      combinedMassPerM,
      combinedTotalMass,
    });
  }

  function handleReset() {
    setOd("");
    setWt("");
    setLength("12");
    setQty("1");
    setResult(null);
    setSelectedNps(null);
    setCwcEnabled(false);
    setCwcThickness("");
    setCwcDensity("3040");
    setCwcCutback("300");
  }

  function handleAddToRfq() {
    if (!result) return;
    const cwcNote = result.concreteMassPerM ? ` + CWC ${cwcThickness}mm (${cwcDensity} kg/m³)` : "";
    addItem({
      title: `Linepipe — OD ${od} mm × WT ${wt} mm (${alloy.name})`,
      category: "Pipe Weight & CWC Calc",
      specs: `${alloy.spec} · ${result.massPerM} kg/m · Total ${((result.combinedTotalMass ?? result.totalMass) / 1000).toFixed(2)} t${cwcNote}`,
      qty: `${result.totalLength} m (${qty} × ${length} m)`,
    });
    onClose();
    openDrawer();
  }

  return (
    <div
      className="calc-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="calc-modal-content">
        <button className="calc-modal-close" onClick={onClose} aria-label="Close calculator">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
        <h2 className="calc-modal-title">Multi-Alloy Pipe Weight &amp; CWC Calculator</h2>

        <div className="res-calc-field" style={{ marginBottom: 14 }}>
          <label className="res-calc-label" htmlFor="modal-alloy">
            Material / Alloy Grade ({alloy.densityKgM3} kg/m³)
          </label>
          <select
            id="modal-alloy"
            className="res-calc-input"
            value={alloyId}
            onChange={(e) => setAlloyId(e.target.value)}
          >
            {ALLOY_GRADES.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name} — {g.spec}
              </option>
            ))}
          </select>
        </div>

        <div className="res-calc-field">
          <label className="res-calc-label">Quick Select — NPS</label>
          <div className="res-nps-grid" style={{ gridTemplateColumns: "repeat(6, 1fr)" }}>
            {COMMON_NPS_QUICK.slice(2).map((s, i) => (
              <button
                key={s.label}
                type="button"
                className={`res-nps-btn${selectedNps === i ? " active" : ""}`}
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

        <div className="res-calc-row" style={{ marginTop: 12 }}>
          <div className="res-calc-field">
            <label className="res-calc-label" htmlFor="modal-od">
              OD (mm)
            </label>
            <input
              id="modal-od"
              type="number"
              step="0.01"
              min="0"
              className="res-calc-input"
              placeholder="e.g. 219.08"
              value={od}
              onChange={(e) => {
                setOd(e.target.value);
                setSelectedNps(null);
              }}
            />
          </div>
          <div className="res-calc-field">
            <label className="res-calc-label" htmlFor="modal-wt">
              Wall Thickness (mm)
            </label>
            <input
              id="modal-wt"
              type="number"
              step="0.01"
              min="0"
              className="res-calc-input"
              placeholder="e.g. 8.18"
              value={wt}
              onChange={(e) => setWt(e.target.value)}
            />
          </div>
        </div>

        <div className="res-calc-row">
          <div className="res-calc-field">
            <label className="res-calc-label" htmlFor="modal-len">
              Joint Length (m)
            </label>
            <input
              id="modal-len"
              type="number"
              step="0.1"
              min="0"
              className="res-calc-input"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
          </div>
          <div className="res-calc-field">
            <label className="res-calc-label" htmlFor="modal-qty">
              Quantity (joints)
            </label>
            <input
              id="modal-qty"
              type="number"
              step="1"
              min="1"
              className="res-calc-input"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
            />
          </div>
        </div>

        <div className="res-cwc-toggle">
          <label className="res-cwc-check">
            <input type="checkbox" checked={cwcEnabled} onChange={(e) => setCwcEnabled(e.target.checked)} />
            <span>Include Concrete Weight Coating (CWC)</span>
          </label>
        </div>

        {cwcEnabled && (
          <div className="res-cwc-fields">
            <div className="res-calc-row">
              <div className="res-calc-field">
                <label className="res-calc-label" htmlFor="modal-cwc-t">
                  CWC Thickness (mm)
                </label>
                <input
                  id="modal-cwc-t"
                  type="number"
                  step="1"
                  min="0"
                  className="res-calc-input"
                  placeholder="e.g. 40"
                  value={cwcThickness}
                  onChange={(e) => setCwcThickness(e.target.value)}
                />
              </div>
              <div className="res-calc-field">
                <label className="res-calc-label" htmlFor="modal-cwc-d">
                  Density (kg/m³)
                </label>
                <input
                  id="modal-cwc-d"
                  type="number"
                  step="10"
                  min="0"
                  className="res-calc-input"
                  value={cwcDensity}
                  onChange={(e) => setCwcDensity(e.target.value)}
                />
              </div>
            </div>
            <div className="res-calc-field">
              <label className="res-calc-label" htmlFor="modal-cwc-cb">
                Cutback per End (mm)
              </label>
              <input
                id="modal-cwc-cb"
                type="number"
                step="10"
                min="0"
                className="res-calc-input"
                value={cwcCutback}
                onChange={(e) => setCwcCutback(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="res-calc-actions" style={{ marginTop: 16 }}>
          <button type="button" className="res-calc-btn-primary" onClick={calculate}>
            Calculate
          </button>
          <button type="button" className="res-calc-btn-reset" onClick={handleReset}>
            Reset
          </button>
        </div>

        {result && (
          <div className="res-calc-results" style={{ marginTop: 18 }}>
            <div className="res-result-row">
              <span>Pipe Mass ({alloy.name})</span>
              <strong>{result.massPerM.toFixed(2)} kg/m</strong>
            </div>
            <div className="res-result-row">
              <span>Total Bare Pipe ({result.totalLength} m)</span>
              <strong>
                {result.totalMass.toLocaleString()} kg ({(result.totalMass / 1000).toFixed(2)} t)
              </strong>
            </div>
            <div className="res-result-row">
              <span>Preliminary Barlow Pressure / Internal Vol</span>
              <strong>
                {result.barlowMpa} MPa · {result.volLPerM} L/m
              </strong>
            </div>
            {result.concreteMassPerM !== undefined && (
              <>
                <div className="res-result-row">
                  <span>Concrete Coating Mass</span>
                  <strong>{result.concreteMassPerM.toFixed(2)} kg/m</strong>
                </div>
                <div className="res-result-row res-result-highlight">
                  <span>Combined Total ({result.totalLength} m)</span>
                  <strong>
                    {result.combinedTotalMass?.toLocaleString()} kg ({((result.combinedTotalMass || 0) / 1000).toFixed(2)} t)
                  </strong>
                </div>
              </>
            )}
            <button
              type="button"
              className="v2-btn-primary v2-btn-full"
              style={{ marginTop: 14 }}
              onClick={handleAddToRfq}
            >
              + Push Spec to RFQ Package
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
