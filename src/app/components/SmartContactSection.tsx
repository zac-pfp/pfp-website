"use client";

import React, { useState, useRef } from "react";
import { useRfq } from "./RfqContext";

interface SmartContactSectionProps {
  id?: string;
  productInterest?: string;
  industry?: string;
  heading?: string;
  subheading?: string;
}

type Lane = "rfq" | "mto" | "shutdown";

const OFFICES = [
  { label: "Perth / WA (Head Office)", phone: "+61 8 6399 0600", tel: "+61863990600", email: "salesperth@pfp.com.au", addr: "Unit 1, 245 Barrington St, Bibra Lake WA 6163" },
  { label: "Brisbane / QLD", phone: "+61 414 035 166", tel: "+61414035166", email: "salesqld@pfp.com.au", addr: "Queensland Project & Industrial Sales" },
  { label: "Melbourne / VIC", phone: "+61 414 035 166", tel: "+61414035166", email: "salesvic@pfp.com.au", addr: "Victoria & Southern States Sales" },
];

export default function SmartContactSection({
  id = "contact",
  productInterest,
  industry,
  heading = "Submit an RFQ or MTO",
  subheading = "Route your specification package, MTO spreadsheet, or urgent shutdown enquiry directly to our engineering sales desk. Same-business-day response guaranteed.",
}: SmartContactSectionProps) {
  const { items, removeItem, openDrawer, clearItems } = useRfq();
  const [lane, setLane] = useState<Lane>("rfq");
  const [office, setOffice] = useState(OFFICES[0].label);
  const [projectPhase, setProjectPhase] = useState("Firm Tender / Project Supply");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [attachment, setAttachment] = useState<{ filename: string; contentBase64: string; sizeKb: number } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }
    const allowed = [".pdf", ".xlsx", ".xls", ".csv"];
    if (!allowed.some((ext) => file.name.toLowerCase().endsWith(ext))) {
      setFileError("Please attach a PDF, XLSX, XLS, or CSV file.");
      e.target.value = "";
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setFileError("Maximum attachment size is 4 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const res = String(reader.result || "");
      const base64 = res.includes(",") ? res.split(",")[1] : res;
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

    const urgencyLabel =
      lane === "shutdown"
        ? "URGENT — Shutdown / Breakdown Supply"
        : lane === "mto"
          ? "MTO / BOM Package Upload"
          : "Standard RFQ / Technical Enquiry";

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
          industry,
          productInterest,
          urgency: urgencyLabel,
          projectPhase,
          message,
          website: honeypot,
          rfqItems: items.map((it) => ({
            title: it.title,
            category: it.category,
            specs: it.specs,
            qty: it.qty,
          })),
          attachment: attachment
            ? { filename: attachment.filename, contentBase64: attachment.contentBase64 }
            : null,
          source: typeof window !== "undefined" ? window.location.pathname : "/",
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Could not submit your enquiry. Please try again.");
        return;
      }
      setStatus("success");
      clearItems();
      setAttachment(null);
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please retry or call +61 8 6399 0600 directly.");
    }
  }

  return (
    <section className="v2-rfq-section" id={id}>
      <div className="v2-container">
        <div className="v2-rfq-grid">
          {/* Left column: context + regional desks */}
          <div className="v2-rfq-info">
            <span className="v2-eyebrow">Direct Engineering Sales</span>
            <h2 className="v2-h2">
              {heading.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="v2-green">{heading.split(" ").slice(-1)[0]}</span>
            </h2>
            <p className="v2-lead">{subheading}</p>

            <div className="v2-sla-strip">
              <div>
                <strong>Same-Day</strong>
                <span>Technical Response</span>
              </div>
              <div>
                <strong>Pipebase</strong>
                <span>EN 10204 3.1 / 3.2</span>
              </div>
              <div>
                <strong>Nationwide</strong>
                <span>WA · QLD · VIC · NT</span>
              </div>
            </div>

            <div className="v2-office-list">
              {OFFICES.map((o) => (
                <button
                  key={o.label}
                  type="button"
                  className={`v2-office-card${office === o.label ? " active" : ""}`}
                  onClick={() => setOffice(o.label)}
                >
                  <div className="v2-office-top">
                    <span className="v2-office-name">{o.label}</span>
                    {office === o.label && <span className="v2-office-badge">Selected Desk</span>}
                  </div>
                  <div className="v2-office-addr">{o.addr}</div>
                  <div className="v2-office-links">
                    <a href={`tel:${o.tel}`} onClick={(e) => e.stopPropagation()}>
                      {o.phone}
                    </a>
                    <span>·</span>
                    <a href={`mailto:${o.email}`} onClick={(e) => e.stopPropagation()}>
                      {o.email}
                    </a>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right column: Multi-mode RFQ Workbench */}
          <div className="v2-rfq-card">
            <div className="v2-lane-tabs" role="tablist" aria-label="Enquiry type">
              <button
                type="button"
                role="tab"
                aria-selected={lane === "rfq"}
                className={`v2-lane-tab${lane === "rfq" ? " active" : ""}`}
                onClick={() => setLane("rfq")}
              >
                RFQ / Spec Quote
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={lane === "mto"}
                className={`v2-lane-tab${lane === "mto" ? " active" : ""}`}
                onClick={() => setLane("mto")}
              >
                Upload MTO / BOM
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={lane === "shutdown"}
                className={`v2-lane-tab v2-lane-urgent${lane === "shutdown" ? " active" : ""}`}
                onClick={() => setLane("shutdown")}
              >
                Urgent Shutdown
              </button>
            </div>

            {lane === "shutdown" && (
              <div className="v2-urgent-alert">
                <strong>Priority Shutdown Mobilisation:</strong> Submissions here are flagged <code>[URGENT]</code>. For immediate breakdown dispatch, also call Perth HQ on{" "}
                <a href="tel:+61863990600">+61 8 6399 0600</a>.
              </div>
            )}

            {items.length > 0 && (
              <div className="v2-attached-specs">
                <div className="v2-attached-head">
                  <span>
                    <strong>{items.length}</strong> spec line item{items.length > 1 ? "s" : ""} attached from your RFQ package
                  </span>
                  <button type="button" className="v2-link-btn" onClick={openDrawer}>
                    Edit items
                  </button>
                </div>
                <div className="v2-attached-chips">
                  {items.slice(0, 4).map((it) => (
                    <span key={it.id} className="v2-spec-chip">
                      {it.title} ({it.qty})
                      <button type="button" onClick={() => removeItem(it.id)} aria-label={`Remove ${it.title}`}>
                        ×
                      </button>
                    </span>
                  ))}
                  {items.length > 4 && <span className="v2-spec-chip">+{items.length - 4} more</span>}
                </div>
              </div>
            )}

            {status === "success" ? (
              <div className="v2-success-box">
                <div className="v2-success-icon">✓</div>
                <h3>Enquiry Sent to {office}</h3>
                <p>
                  Thank you — your {lane === "shutdown" ? "urgent shutdown request" : "RFQ package"} has been received. Expect a response from a PFP engineer within the same business day.
                </p>
                <button type="button" className="v2-btn-secondary" onClick={() => setStatus("idle")}>
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form className="v2-rfq-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                  aria-hidden="true"
                />

                <div className="v2-field-row">
                  <div className="v2-field">
                    <label htmlFor={`${id}-name`}>Full Name *</label>
                    <input id={`${id}-name`} required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
                  </div>
                  <div className="v2-field">
                    <label htmlFor={`${id}-company`}>Company / EPC</label>
                    <input id={`${id}-company`} value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Woodside, BHP, Worley" />
                  </div>
                </div>

                <div className="v2-field-row">
                  <div className="v2-field">
                    <label htmlFor={`${id}-email`}>Work Email *</label>
                    <input id={`${id}-email`} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com.au" />
                  </div>
                  <div className="v2-field">
                    <label htmlFor={`${id}-phone`}>Phone {lane === "shutdown" ? "*" : ""}</label>
                    <input
                      id={`${id}-phone`}
                      type="tel"
                      required={lane === "shutdown"}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+61 8 0000 0000"
                    />
                  </div>
                </div>

                <div className="v2-field-row">
                  <div className="v2-field">
                    <label htmlFor={`${id}-office`}>Route to Office</label>
                    <select id={`${id}-office`} value={office} onChange={(e) => setOffice(e.target.value)}>
                      {OFFICES.map((o) => (
                        <option key={o.label} value={o.label}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="v2-field">
                    <label htmlFor={`${id}-phase`}>Project Stage</label>
                    <select id={`${id}-phase`} value={projectPhase} onChange={(e) => setProjectPhase(e.target.value)}>
                      <option>Firm Tender / Project Supply</option>
                      <option>FEED / Engineering Study</option>
                      <option>Planned Maintenance / Shutdown</option>
                      <option>Immediate Breakdown / Stock Check</option>
                    </select>
                  </div>
                </div>

                {/* MTO / BOM file attachment */}
                <div className="v2-field">
                  <label>
                    {lane === "mto"
                      ? "Upload MTO / BOM / Isometric Package (PDF, XLSX, XLS, CSV · max 4 MB)"
                      : "Optional MTO / Drawing Attachment (PDF, XLSX, CSV · max 4 MB)"}
                  </label>
                  <div
                    className={`v2-file-drop${lane === "mto" ? " v2-file-drop-highlight" : ""}`}
                    onClick={() => fileRef.current?.click()}
                  >
                    <input
                      ref={fileRef}
                      type="file"
                      accept=".pdf,.xlsx,.xls,.csv"
                      onChange={handleFile}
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
                            if (fileRef.current) fileRef.current.value = "";
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <span>
                        <strong>Click to attach MTO, BOM or Isometric PDF</strong> — routed directly to PFP estimating
                      </span>
                    )}
                  </div>
                  {fileError && <span className="v2-error-inline">{fileError}</span>}
                </div>

                <div className="v2-field">
                  <label htmlFor={`${id}-msg`}>Scope, Operating Conditions &amp; Delivery Window</label>
                  <textarea
                    id={`${id}-msg`}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      productInterest
                        ? `Tell us about your ${productInterest.toLowerCase()} requirements — sizes, schedules, grades, delivery site and target date...`
                        : "Sizes/schedules, media & temperature, material grade, certification (EN 10204 3.1/3.2, NACE), and delivery site..."
                    }
                  />
                </div>

                {status === "error" && errorMsg && (
                  <div className="v2-error-banner" role="alert">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  className={`v2-btn-primary v2-btn-full${lane === "shutdown" ? " v2-btn-urgent" : ""}`}
                  disabled={status === "submitting"}
                >
                  {status === "submitting"
                    ? "Routing to PFP Engineering Desk…"
                    : lane === "shutdown"
                      ? "Dispatch Urgent Shutdown Request →"
                      : items.length > 0
                        ? `Submit RFQ Package (${items.length} item${items.length > 1 ? "s" : ""}) →`
                        : "Submit Enquiry →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
