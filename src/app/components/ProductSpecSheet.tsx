"use client";

import React from "react";
import { ProductCatalogItem } from "@/lib/catalog";
import { useRfq } from "./RfqContext";

interface ProductSpecSheetProps {
  product: ProductCatalogItem | null;
  onClose: () => void;
}

/**
 * Interactive, printable Technical Data Sheet modal for any PFP product line.
 * Eliminates "Coming Soon" dead ends and enables one-click PDF print or RFQ addition.
 */
export default function ProductSpecSheet({ product, onClose }: ProductSpecSheetProps) {
  const { addItem } = useRfq();

  if (!product) return null;

  return (
    <div
      className="v2-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.title} Technical Specification Sheet`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="v2-spec-modal">
        <div className="v2-spec-modal-bar no-print">
          <span className="v2-spec-doc-code">PFP-TDS-{product.slug.toUpperCase().slice(0, 8)} · REV 2026</span>
          <div className="v2-spec-modal-actions">
            <button type="button" className="v2-btn-secondary-sm" onClick={() => window.print()}>
              Print / Save PDF
            </button>
            <button
              type="button"
              className="v2-btn-primary-sm"
              onClick={() => {
                addItem({
                  title: product.title,
                  category: "Technical Spec Sheet",
                  specs: `${product.keySpecs.sizes} · ${product.keySpecs.pressure} · ${product.keySpecs.standards}`,
                });
              }}
            >
              + Add to RFQ
            </button>
            <button type="button" className="v2-icon-close" onClick={onClose} aria-label="Close spec sheet">
              ×
            </button>
          </div>
        </div>

        <div className="v2-spec-sheet-body">
          <div className="v2-spec-sheet-header">
            <div>
              <div className="v2-spec-brand">PFP (AUST) PTY LTD · TECHNICAL DATA SHEET</div>
              <h2>{product.title}</h2>
              <p>{product.summary}</p>
            </div>
            <div className="v2-spec-meta-box">
              <div><strong>ISO 9001:2015</strong> · Bureau Veritas AU007245-1</div>
              <div><strong>QMS:</strong> Pipebase Traceability</div>
              <div><strong>ABN:</strong> 31 062 673 223</div>
              <div><strong>Perth HQ:</strong> +61 8 6399 0600</div>
            </div>
          </div>

          <div className="v2-spec-kpi-row">
            <div>
              <span>Size Range</span>
              <strong>{product.keySpecs.sizes}</strong>
            </div>
            <div>
              <span>Pressure Envelope</span>
              <strong>{product.keySpecs.pressure}</strong>
            </div>
            <div>
              <span>Temperature</span>
              <strong>{product.keySpecs.temperature}</strong>
            </div>
            <div>
              <span>Compliance</span>
              <strong>{product.keySpecs.standards}</strong>
            </div>
          </div>

          <table className="v2-spec-table">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Engineering Specification</th>
              </tr>
            </thead>
            <tbody>
              {product.datasheetRows.map((row) => (
                <tr key={row.parameter}>
                  <td>{row.parameter}</td>
                  <td>{row.specification}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="v2-spec-apps">
            <h4>Typical Industrial Applications</h4>
            <ul>
              {product.typicalApplications.map((app) => (
                <li key={app}>{app}</li>
              ))}
            </ul>
          </div>

          <div className="v2-spec-footer-note">
            <span>
              Notice: Indicative engineering summary for preliminary selection. Project-specific datasheets, EN 10204 3.1/3.2 certification and ITPs are issued per order via Pipebase.
            </span>
            {product.brochureUrl && (
              <a
                href={product.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print"
              >
                Download Full PDF Brochure ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
