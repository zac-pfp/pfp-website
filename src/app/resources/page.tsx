"use client";

import React, { useState } from "react";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ProductSpecSheet from "../components/ProductSpecSheet";
import BrochurePreview from "../components/BrochurePreview";
import { PRODUCT_CATALOG, ProductCatalogItem } from "@/lib/catalog";
import { useRfq } from "../components/RfqContext";

const BROCHURES = [
  {
    title: "PFP Energy Sector Brochure",
    desc: "Linepipe & coatings, CRA bi-metal clad, exotic valves, flanges and subsea specialty fabrication.",
    href: "/brochures/pfp-energy-sector-brochure.pdf",
    cover: "/brochures/energy-brochure-cover.jpg",
    size: "1.8 MB",
  },
  {
    title: "PFP Mining & Process Industries Brochure",
    desc: "Wear-resistant slurry piping, fluoropolymer-lined acid systems, RTP dewatering and rapid shutdown supply.",
    href: "/brochures/pfp-mining-process-industries-brochure.pdf",
    cover: "/brochures/mining-brochure-cover.jpg",
    size: "0.9 MB",
  },
  {
    title: "PFP-RX Wear Resistant Piping",
    desc: "Complete PFP-RX POE lined steel, wear-lined RTP and co-extruded PE brochure with Ring Rope abrasion test data.",
    href: "/brochures/pfp-rx-wear-resistant-piping.pdf",
    cover: "/brochures/rx-brochure-cover.jpg",
    size: "3.6 MB",
  },
];

export default function ResourcesPage() {
  const { addItem } = useRfq();
  const [activeSpec, setActiveSpec] = useState<ProductCatalogItem | null>(null);

  return (
    <>
      <Nav />

      <section className="v2-subhero">
        <div className="v2-blueprint-grid" aria-hidden="true" />
        <div className="v2-container">
          <div className="v2-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Technical Specs &amp; Resources</span>
          </div>
          <span className="v2-eyebrow">Technical Library · Zero Dead Ends</span>
          <h1 className="v2-subhero-title">
            Technical Spec Sheets, <span className="v2-green">Brochures</span> &amp; Certifications
          </h1>
          <p className="v2-subhero-lead">
            Inspect or print live Technical Data Sheets across all 8 PFP product lines, download sector brochures, and access Bureau Veritas ISO 9001:2015 certification.
          </p>
        </div>
      </section>

      {/* SECTION 1: LIVE INTERACTIVE TECHNICAL DATA SHEETS (REPLACES "COMING SOON") */}
      <section className="v2-res-section v2-res-light">
        <div className="v2-container">
          <div className="v2-section-head v2-section-head-light">
            <span className="v2-eyebrow v2-eyebrow-dark">Interactive &amp; Print-Ready · All 8 Systems</span>
            <h2 className="v2-h2 v2-h2-dark">
              Technical <span className="v2-green">Data Sheets</span>
            </h2>
            <p className="v2-lead v2-lead-dark">
              Click any system below to open its structured engineering specification sheet (printable as PDF) or add directly to your RFQ package.
            </p>
          </div>

          <div className="v2-tds-grid">
            {PRODUCT_CATALOG.map((p) => (
              <div key={p.slug} className="v2-tds-card">
                <div className="v2-tds-top">
                  <span className="v2-tds-code">PFP-TDS-{p.slug.toUpperCase().slice(0, 6)}</span>
                  <span className="v2-tds-std">{p.keySpecs.standards}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.tagline}</p>
                <div className="v2-tds-meta">
                  <span>{p.keySpecs.sizes}</span>
                  <span>·</span>
                  <span>{p.keySpecs.pressure}</span>
                </div>
                <div className="v2-tds-actions">
                  <button type="button" className="v2-btn-primary-sm" onClick={() => setActiveSpec(p)}>
                    Open / Print Spec Sheet
                  </button>
                  <button
                    type="button"
                    className="v2-btn-ghost-dark-sm"
                    onClick={() =>
                      addItem({
                        title: p.title,
                        category: "Technical Data Sheet",
                        specs: `${p.keySpecs.sizes} · ${p.keySpecs.pressure} · ${p.keySpecs.standards}`,
                      })
                    }
                  >
                    + RFQ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: DOWNLOADABLE BROCHURES */}
      <section className="v2-res-section v2-res-dark">
        <div className="v2-container">
          <div className="v2-section-head">
            <span className="v2-eyebrow">PDF Catalogues</span>
            <h2 className="v2-h2">
              Sector &amp; Product <span className="v2-green">Brochures</span>
            </h2>
          </div>

          <div className="v2-brochure-grid">
            {BROCHURES.map((b) => (
              <div key={b.href} className="v2-brochure-card">
                <div className="v2-brochure-thumb">
                  <BrochurePreview pdfHref={b.href} coverSrc={b.cover} coverAlt={b.title} variant="dark" hoverLabel="Download PDF" />
                </div>
                <div className="v2-brochure-info">
                  <span className="v2-doc-pill">PDF · {b.size}</span>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                  <a href={b.href} target="_blank" rel="noopener noreferrer" className="v2-btn-primary-sm">
                    Download Brochure ↗
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="v2-placeholder-card" style={{ marginTop: 32 }}>
            <span className="v2-placeholder-badge">STAGING PLACEHOLDER · AWAITING ADDITIONAL PRODUCT BROCHURES</span>
            <h4>Additional Standalone Product PDFs (Optional)</h4>
            <p>
              Currently 3 master brochures are live above. Drop individual PDF brochures for <strong>PTFE Lined Systems</strong>, <strong>Bi-Metal / CRA Clad</strong>, <strong>Heat Exchangers</strong>, <strong>RTP</strong> or <strong>Specialty Fabrication</strong> into <code>public/brochures/</code> whenever ready.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: CERTIFICATIONS & TOOLS */}
      <section className="v2-res-section v2-res-light">
        <div className="v2-container">
          <div className="v2-cert-tools-grid">
            <div className="v2-prequal-table-card">
              <span className="v2-eyebrow v2-eyebrow-dark">Certificates &amp; Approvals</span>
              <h3 style={{ marginBottom: 12 }}>Quality &amp; Vendor Pre-Qualification</h3>
              <p style={{ color: "rgba(0,0,0,0.62)", marginBottom: 20, lineHeight: 1.7 }}>
                Download PFP&apos;s current 2026 Bureau Veritas ISO 9001:2015 certificate or open the 60-second Vendor Pre-Qualification page for ABN, offices and Pipebase QA documentation.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a
                  href="/brochures/pfp-bv-iso9001-certificate-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v2-btn-primary"
                >
                  ISO 9001:2015 Cert (AU007245-1) ↗
                </a>
                <Link href="/quality" className="v2-btn-dark">
                  Open Vendor Pre-Qual Pack →
                </Link>
              </div>
            </div>

            <div className="v2-prequal-table-card v2-card-dark-accent">
              <span className="v2-eyebrow">Interactive Engineering Suite</span>
              <h3 style={{ color: "#fff", marginBottom: 12 }}>Need Calculators or Schedule Tables?</h3>
              <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: 20, lineHeight: 1.7 }}>
                Use PFP&apos;s Multi-Alloy Pipe Weight &amp; Barlow Pressure Calculator, ASME B36.10M/B36.19M Matrix, PFP-RX Wear-Life Estimator and Fluoropolymer Selector.
              </p>
              <Link href="/tools" className="v2-btn-primary">
                Launch Engineering Tools →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <ProductSpecSheet product={activeSpec} onClose={() => setActiveSpec(null)} />
    </>
  );
}
