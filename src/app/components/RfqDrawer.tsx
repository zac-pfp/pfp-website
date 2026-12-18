"use client";

import React, { useState, useRef } from "react";
import { useRfq } from "./RfqContext";

const OFFICES = [
  "Perth / WA (Head Office)",
  "Brisbane / QLD",
  "Melbourne / VIC",
  "National / EPC Project",
];

const URGENCIES = [
  "Standard Quote (Same-Day Response)",
  "Firm Tender / Bid Submission",
  "FEED / Budgetary Estimate",
  "URGENT — Shutdown / Breakdown Supply",
];

export default function RfqDrawer() {
  const { items, drawerOpen, closeDrawer, removeItem, updateQty, clearItems } = useRfq();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [office, setOffice] = useState(OFFICES[0]);
  const [urgency, setUrgency] = useState(URGENCIES[0]);
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState<{ filename: string; contentBase64: string; sizeKb: number } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!drawerOpen) return null;

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }
    const allowed = [".pdf", ".xlsx", ".xls", ".csv"];
    const lower = file.name.toLowerCase();
    if (!allowed.some((ext) => lower.endsWith(ext))) {
      setFileError("Accepted formats: PDF, XLSX, XLS, CSV.");
      e.target.value = "";
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setFileError("Maximum file size is 4 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      setAttachment({
        filename: file.name,
        contentBase64: base64,
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
      });
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMsg(null);

    try {
      const resp = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          office,
          urgency,
          message,
          rfqItems: items.map((it) => ({
            title: it.title,
            category: it.category,
            specs: it.specs,
            qty: it.qty,
          })),
          attachment: attachment
            ? { filename: attachment.filename, contentBase64: attachment.contentBase64 }
            : null,
          source: typeof window !== "undefined" ? `RFQ Drawer (${window.location.pathname})` : "RFQ Drawer",
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Unable to send RFQ. Please try again.");
        return;
      }
      setStatus("success");
      clearItems();
      setAttachment(null);
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please call +61 8 6399 0600 or retry.");
    }
  }

  return (
    <div
      className="v2-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="RFQ Package Workbench"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <div className="v2-drawer">
        <div className="v2-drawer-head">
          <div>
            <span className="v2-eyebrow">PFP RFQ Workbench</span>
            <h2 className="v2-drawer-title">
              RFQ Package {items.length > 0 && <span className="v2-count-pill">{items.length}</span>}
            </h2>
          </div>
          <button type="button" className="v2-icon-close" onClick={closeDrawer} aria-label="Close RFQ drawer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="v2-drawer-body">
          {status === "success" ? (
            <div className="v2-success-box">
              <div className="v2-success-icon">✓</div>
              <h3>RFQ Package Received</h3>
              <p>
                Your structured specification package has been routed to our <strong>{office}</strong> engineering sales desk. A PFP specialist will respond within the same business day.
              </p>
              <p className="v2-muted-sm">
                Urgent shutdown? Call Perth HQ directly on <a href="tel:+61863990600">+61 8 6399 0600</a>.
              </p>
              <button
                type="button"
                className="v2-btn-primary"
                onClick={() => {
                  setStatus("idle");
                  closeDrawer();
                }}
              >
                Return to Site
              </button>
            </div>
          ) : (
            <>
              {/* Saved Spec Items */}
              <div className="v2-drawer-section">
                <div className="v2-drawer-sec-head">
                  <h3>Selected Line Items ({items.length})</h3>
                  {items.length > 0 && (
                    <button type="button" className="v2-link-btn" onClick={clearItems}>
                      Clear all
                    </button>
                  )}
                </div>

                {items.length === 0 ? (
                  <div className="v2-empty-rfq">
                    No spec items added yet. You can add items from the <strong>System Selector</strong>, any <strong>Product Page</strong>, or the <strong>Engineering Tools</strong> — or upload your MTO/BOM spreadsheet directly below.
                  </div>
                ) : (
                  <div className="v2-rfq-list">
                    {items.map((item) => (
                      <div key={item.id} className="v2-rfq-item">
                        <div className="v2-rfq-item-top">
                          <div>
                            <span className="v2-rfq-cat">{item.category}</span>
                            <div className="v2-rfq-title">{item.title}</div>
                          </div>
                          <button
                            type="button"
                            className="v2-rfq-remove"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.title}`}
                          >
                            ×
                          </button>
                        </div>
                        <div className="v2-rfq-specs">{item.specs}</div>
                        <div className="v2-rfq-qty-row">
                          <label htmlFor={`qty-${item.id}`}>Qty / Length:</label>
                          <input
                            id={`qty-${item.id}`}
                            type="text"
                            value={item.qty}
                            onChange={(e) => updateQty(item.id, e.target.value)}
                            placeholder="e.g. 240 m / 12 spools"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submission Form */}
              <form className="v2-drawer-form" onSubmit={handleSubmit}>
                <div className="v2-field-row">
                  <div className="v2-field">
                    <label htmlFor="dr-urgency">Priority / Urgency</label>
                    <select id="dr-urgency" value={urgency} onChange={(e) => setUrgency(e.target.value)}>
                      {URGENCIES.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="v2-field">
                    <label htmlFor="dr-office">Regional Desk</label>
                    <select id="dr-office" value={office} onChange={(e) => setOffice(e.target.value)}>
                      {OFFICES.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* MTO / BOM upload */}
                <div className="v2-field">
                  <label>Attach MTO / BOM / Isometrics (optional · PDF, XLSX, CSV · max 4 MB)</label>
                  <div className="v2-file-drop" onClick={() => fileInputRef.current?.click()}>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.xlsx,.xls,.csv"
                      onChange={handleFileChange}
                      style={{ display: "none" }}
                    />
                    {attachment ? (
                      <div className="v2-file-selected">
                        <span>
                          <strong>{attachment.filename}</strong> ({attachment.sizeKb} KB)
                        </span>
                        <button
                          type="button"
                          className="v2-link-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setAttachment(null);
                            if (fileInputRef.current) fileInputRef.current.value = "";
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <span>Click to attach MTO spreadsheet, datasheet, or isometric PDF</span>
                    )}
                  </div>
                  {fileError && <span className="v2-error-inline">{fileError}</span>}
                </div>

                <div className="v2-field-row">
                  <div className="v2-field">
                    <label htmlFor="dr-name">Full Name *</label>
                    <input id="dr-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Smith" />
                  </div>
                  <div className="v2-field">
                    <label htmlFor="dr-company">Company / EPC</label>
                    <input id="dr-company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name" />
                  </div>
                </div>

                <div className="v2-field-row">
                  <div className="v2-field">
                    <label htmlFor="dr-email">Work Email *</label>
                    <input id="dr-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com.au" />
                  </div>
                  <div className="v2-field">
                    <label htmlFor="dr-phone">Phone</label>
                    <input id="dr-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+61 400 000 000" />
                  </div>
                </div>

                <div className="v2-field">
                  <label htmlFor="dr-msg">Delivery Location, Required Date &amp; Notes</label>
                  <textarea
                    id="dr-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Site location (e.g. Pilbara / Kwinana / Gladstone), required delivery date, NACE/EN 10204 3.2 requirements..."
                  />
                </div>

                {status === "error" && errorMsg && (
                  <div className="v2-error-banner" role="alert">
                    {errorMsg}
                  </div>
                )}

                <button type="submit" className="v2-btn-primary v2-btn-full" disabled={status === "submitting"}>
                  {status === "submitting"
                    ? "Submitting RFQ Package…"
                    : `Submit RFQ Package${items.length > 0 ? ` (${items.length} item${items.length > 1 ? "s" : ""})` : ""}`}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
