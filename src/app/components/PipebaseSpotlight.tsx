"use client";

import React, { useState } from "react";
import Link from "next/link";

interface PipebaseSpotlightProps {
  compact?: boolean;
}

const TRACE_STEPS = [
  {
    code: "PB-01",
    title: "Approved Mill Qualification",
    status: "VERIFIED",
    detail:
      "Every mill and sub-vendor is vetted against ISO 9001, API/ASME manufacturing capabilities and Tier-1 client Approved Manufacturer Lists before PO release.",
    sampleFields: [
      { k: "AML Status", v: "Tier-1 Qualified Mill" },
      { k: "Audit Trail", v: "ISO 9001:2015 · BV AU007245-1" },
      { k: "PO Verification", v: "Spec & NACE Compliance Locked" },
    ],
  },
  {
    code: "PB-02",
    title: "Heat-Number & Lot Traceability",
    status: "TRACKED",
    detail:
      "Pipebase binds every pipe joint, fitting, flange, stud bolt and valve serial number to its originating mill heat number and EN 10204 3.1 / 3.2 Mill Test Certificate.",
    sampleFields: [
      { k: "Heat / Cast ID", v: "HT-88412A · Linked to Line #14" },
      { k: "Material Spec", v: "ASTM A312 / UNS S32750 Super Duplex" },
      { k: "Cert Standard", v: "EN 10204 3.2 (3rd-Party Endorsed)" },
    ],
  },
  {
    code: "PB-03",
    title: "ITP Hold Points & NDT Witness",
    status: "CLEARED",
    detail:
      "Inspection and Test Plans (ITPs), Positive Material Identification (PMI), UT/RT welds, Charpy impact tests, 15 kV liner spark tests and hydrotests are logged against every hold point.",
    sampleFields: [
      { k: "NDT Suite", v: "100% PMI · UT/RT · Hydrostatic" },
      { k: "Witness Agency", v: "Bureau Veritas / Client Inspector" },
      { k: "NCR Status", v: "0 Open Non-Conformances" },
    ],
  },
  {
    code: "PB-04",
    title: "Coating, Lining & Spool QC",
    status: "VERIFIED",
    detail:
      "Dry film thickness (DFT), holiday detection, adhesion checks, CWC density logs and IFJC robotic field-joint video records are indexed directly into the order dossier.",
    sampleFields: [
      { k: "Coating QC", v: "DFT · 15 kV Spark · Adhesion Pass" },
      { k: "Dimensional", v: "Isometric Tolerance Signed Off" },
      { k: "Release Gate", v: "QA Manager Digital Sign-Off" },
    ],
  },
  {
    code: "PB-05",
    title: "Digital MDR Handover & Delivery",
    status: "RELEASED",
    detail:
      "Before steel even arrives on site, your QA/QC team receives a structured, searchable Manufacturer's Data Report (MDR) — eliminating site hold-ups and missing-certificate delays.",
    sampleFields: [
      { k: "MDR Package", v: "Bookmarked PDF + Indexed Register" },
      { k: "Dispatch", v: "Packing List Linked to Heat #s" },
      { k: "Retention", v: "Permanent Digital Archive in Pipebase" },
    ],
  },
];

export default function PipebaseSpotlight({ compact = false }: PipebaseSpotlightProps) {
  const [stepIdx, setStepIdx] = useState(1);
  const current = TRACE_STEPS[stepIdx];

  return (
    <section className="v2-pipebase-section" id="pipebase">
      <div className="v2-container">
        <div className="v2-pipebase-header">
          <div>
            <span className="v2-eyebrow">Proprietary QA/QC Advantage · ISO 9001:2015</span>
            <h2 className="v2-h2">
              Meet <span className="v2-green">Pipebase</span> — Zero-Gap Material Traceability
            </h2>
            <p className="v2-lead">
              Most suppliers chase paper certificates in spreadsheets after materials arrive on site. Pipebase is PFP&apos;s integrated Quality Management System — governing mill qualification, heat-number traceability, ITP hold points and audit-ready MDR handovers on every order.
            </p>
          </div>
          {compact && (
            <div className="v2-pipebase-cta-wrap">
              <Link href="/quality" className="v2-btn-primary">
                Explore Quality &amp; Pre-Qual Pack →
              </Link>
              <a
                href="/brochures/pfp-bv-iso9001-certificate-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="v2-btn-secondary"
              >
                ISO 9001:2015 Cert (PDF) ↗
              </a>
            </div>
          )}
        </div>

        {/* Interactive 5-stage pipeline */}
        <div className="v2-pb-pipeline" role="tablist" aria-label="Pipebase traceability stages">
          {TRACE_STEPS.map((s, i) => (
            <button
              key={s.code}
              type="button"
              role="tab"
              aria-selected={stepIdx === i}
              className={`v2-pb-step${stepIdx === i ? " active" : ""}${i < stepIdx ? " passed" : ""}`}
              onClick={() => setStepIdx(i)}
            >
              <span className="v2-pb-code">{s.code}</span>
              <strong>{s.title}</strong>
            </button>
          ))}
        </div>

        {/* Live Dossier Inspector */}
        <div className="v2-pb-console" key={current.code}>
          <div className="v2-pb-console-left">
            <div className="v2-pb-status-row">
              <span className="v2-pb-chip">{current.code}</span>
              <span className="v2-pb-verified">● {current.status}</span>
            </div>
            <h3>{current.title}</h3>
            <p>{current.detail}</p>

            <div className="v2-pb-fields">
              {current.sampleFields.map((f) => (
                <div key={f.k} className="v2-pb-field">
                  <span>{f.k}</span>
                  <strong>{f.v}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="v2-pb-console-right">
            <div className="v2-placeholder-card">
              <span className="v2-placeholder-badge">STAGING PLACEHOLDER · AWAITING PFP INPUT</span>
              <h4>Pipebase Live Screenshot &amp; Verified QA KPIs</h4>
              <p>
                Drop in an anonymized screenshot of the Pipebase UI (e.g. Order Traceability / MDR Register view) plus verified performance stats to replace this box before merging to <code>main</code>:
              </p>
              <div className="v2-placeholder-metrics">
                <div>
                  <strong>[XX,XXX+]</strong>
                  <span>MTRs / Certs Tracked</span>
                </div>
                <div>
                  <strong>[99.X%]</strong>
                  <span>On-Time MDR Handover</span>
                </div>
                <div>
                  <strong>[XXX+]</strong>
                  <span>Qualified Global Mills</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
