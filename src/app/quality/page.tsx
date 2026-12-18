"use client";

import React, { useState } from "react";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import PipebaseSpotlight from "../components/PipebaseSpotlight";
import SmartContactSection from "../components/SmartContactSection";

const PREQUAL_FIELDS = [
  { label: "Legal Entity Name", value: "PFP (Aust) Pty Ltd" },
  { label: "Australian Business Number (ABN)", value: "31 062 673 223" },
  { label: "Ownership", value: "100% Australian-Owned & Operated (Est. 1987)" },
  { label: "Head Office & Warehouse", value: "Unit 1, 245 Barrington Street, Bibra Lake WA 6163" },
  { label: "Quality Certification", value: "ISO 9001:2015 — Bureau Veritas (Cert AU007245-1)" },
  { label: "Quality Management Platform", value: "Pipebase — Proprietary Integrated QMS & Traceability" },
  { label: "Sales Desks", value: "Perth (+61 8 6399 0600) · Brisbane & Melbourne (+61 414 035 166)" },
  { label: "Commercial Emails", value: "salesperth@pfp.com.au · salesqld@pfp.com.au · salesvic@pfp.com.au" },
];

const QA_STANDARDS = [
  {
    code: "EN 10204 3.1 & 3.2",
    title: "Mill Test Certification",
    desc: "Full heat-number traceability from melt to site delivery, including independent 3.2 witness endorsement by Bureau Veritas, Lloyd's, DNV or SGS.",
  },
  {
    code: "NACE MR0175 / ISO 15156",
    title: "Sour Service Compliance",
    desc: "Hardness limits, HIC/SSCC testing and CRA alloy verification for H₂S oil, gas, LNG and offshore subsea piping systems.",
  },
  {
    code: "API 5L / API 5LD / DNV-ST-F101",
    title: "Pipeline & Clad Qualification",
    desc: "UT, RT, hydrostatic, Charpy impact, DWTT, CTOD, shear bond and corrosion testing (ASTM G48 / A262) tracked per lot.",
  },
  {
    code: "ASTM F1545-15A · 15 kV Spark",
    title: "Fluoropolymer & Coating QC",
    desc: "100% 15 kV electrostatic spark testing, hydrostatic proof tests, DFT logs, holiday testing and IFJC wireless robotic weld-joint video records.",
  },
  {
    code: "ASME VIII / TEMA / AS 1210",
    title: "Fabrication & Pressure Vessels",
    desc: "WPS/PQR qualification, weld maps, PMI, dimensional control and structured Manufacturer's Data Reports (MDRs) compiled in Pipebase.",
  },
  {
    code: "ISO 9001:2015 (AU007245-1)",
    title: "Bureau Veritas Audited QMS",
    desc: "Externally audited quality management covering procurement, warehousing, coating/fabrication oversight and project expediting.",
  },
];

export default function QualityPage() {
  const [copied, setCopied] = useState(false);

  function copyPreQualSummary() {
    const text = PREQUAL_FIELDS.map((f) => `${f.label}: ${f.value}`).join("\n");
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    });
  }

  return (
    <>
      <Nav />

      <section className="v2-subhero">
        <div className="v2-blueprint-grid" aria-hidden="true" />
        <div className="v2-container">
          <div className="v2-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Quality &amp; Pipebase QMS</span>
          </div>
          <span className="v2-eyebrow">ISO 9001:2015 · Bureau Veritas AU007245-1</span>
          <h1 className="v2-subhero-title">
            Quality Assurance, <span className="v2-green">Pipebase QMS</span> &amp; Vendor Pre-Qualification
          </h1>
          <p className="v2-subhero-lead">
            Built for Tier-1 EPCs, Owners and QA/QC teams who cannot afford missing certificates, unverified heats or delayed MDR handovers.
          </p>
          <div className="v2-prod-hero-actions">
            <a
              href="/brochures/pfp-bv-iso9001-certificate-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="v2-btn-primary"
            >
              Download 2026 ISO 9001:2015 Certificate (PDF) ↗
            </a>
            <button type="button" className="v2-btn-secondary" onClick={copyPreQualSummary}>
              {copied ? "✓ Copied Corporate Pre-Qual Details" : "Copy Vendor Onboarding Details"}
            </button>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PIPEBASE WALKTHROUGH */}
      <PipebaseSpotlight />

      {/* 60-SECOND VENDOR PRE-QUALIFICATION PACK */}
      <section className="v2-prequal-section" id="prequal">
        <div className="v2-container">
          <div className="v2-section-head v2-section-head-light">
            <span className="v2-eyebrow v2-eyebrow-dark">60-Second SAP / Ariba Onboarding</span>
            <h2 className="v2-h2 v2-h2-dark">
              Vendor <span className="v2-green">Pre-Qualification</span> Pack
            </h2>
            <p className="v2-lead v2-lead-dark">
              Everything procurement and vendor-management teams need to onboard PFP (Aust) Pty Ltd — ready to copy, print or attach to tender registers.
            </p>
          </div>

          <div className="v2-prequal-grid">
            <div className="v2-prequal-table-card">
              <div className="v2-prequal-card-head">
                <h3>Corporate &amp; Accreditation Profile</h3>
                <div style={{ display: "flex", gap: 8 }}>
                  <button type="button" className="v2-mini-btn" onClick={copyPreQualSummary}>
                    {copied ? "✓ Copied" : "Copy All"}
                  </button>
                  <button type="button" className="v2-mini-btn" onClick={() => window.print()}>
                    Print / PDF
                  </button>
                </div>
              </div>
              <dl className="v2-prequal-dl">
                {PREQUAL_FIELDS.map((f) => (
                  <div key={f.label} className="v2-prequal-row">
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="v2-prequal-docs">
              <h3>Pre-Qualification Downloads</h3>
              <a
                href="/brochures/pfp-bv-iso9001-certificate-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="v2-doc-link"
              >
                <span className="v2-doc-pill">PDF</span>
                <div>
                  <strong>ISO 9001:2015 Certificate — Bureau Veritas (2026)</strong>
                  <span>Certificate No. AU007245-1 · Live verified file</span>
                </div>
                <span>↗</span>
              </a>

              <a
                href="/brochures/pfp-energy-sector-brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="v2-doc-link"
              >
                <span className="v2-doc-pill">PDF</span>
                <div>
                  <strong>PFP Energy Sector Capability Brochure</strong>
                  <span>1.8 MB · Linepipe, CRA Clad, Valves &amp; Subsea</span>
                </div>
                <span>↗</span>
              </a>

              <a
                href="/brochures/pfp-mining-process-industries-brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="v2-doc-link"
              >
                <span className="v2-doc-pill">PDF</span>
                <div>
                  <strong>PFP Mining &amp; Process Industries Brochure</strong>
                  <span>0.9 MB · PFP-RX, Fluoropolymer Lined &amp; Plant Supply</span>
                </div>
                <span>↗</span>
              </a>

              <div className="v2-placeholder-card v2-placeholder-light">
                <span className="v2-placeholder-badge">STAGING PLACEHOLDER · AWAITING PFP FILES</span>
                <h4>Additional Vendor Onboarding Pack PDFs</h4>
                <p>Drop into <code>public/brochures/</code> to unlock direct downloads for procurement teams:</p>
                <ul>
                  <li>Corporate Capability Statement (2026 PDF)</li>
                  <li>Certificate of Currency (Public &amp; Products Liability / WorkCover)</li>
                  <li>HSE &amp; Quality Policy Signed Statement</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSPECTION & TESTING STANDARDS MATRIX */}
      <section className="v2-standards-section">
        <div className="v2-container">
          <div className="v2-section-head">
            <span className="v2-eyebrow">Compliance &amp; NDT Standards</span>
            <h2 className="v2-h2">
              Inspection, Testing &amp; <span className="v2-green">Certification</span> Scope
            </h2>
          </div>

          <div className="v2-standards-grid">
            {QA_STANDARDS.map((s) => (
              <div key={s.code} className="v2-std-card">
                <span className="v2-std-code">{s.code}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SmartContactSection
        id="quality-contact"
        productInterest="Vendor Pre-Qualification / QA Enquiry"
        heading="Request a Vendor Pack or QA Audit"
        subheading="Need PFP onboarded onto your AML, a sample Pipebase MDR index, or specific insurance/HSE documentation? Our Perth QA & Sales desk responds same business day."
      />

      <Footer />
    </>
  );
}
