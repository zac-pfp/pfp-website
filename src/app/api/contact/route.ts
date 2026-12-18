import { NextResponse } from "next/server";

/**
 * Contact & RFQ Workbench submission endpoint.
 *
 * Forwards structured enquiries, RFQ line-item packages, urgency flags, and optional
 * MTO/BOM file attachments (.xlsx, .xls, .csv, .pdf up to 4 MB) to regional PFP offices
 * via Resend (https://resend.com).
 *
 * Environment variables:
 *   RESEND_API_KEY       - Required in production
 *   CONTACT_TO_EMAIL     - Default destination (fallback: salesperth@pfp.com.au)
 *   CONTACT_TO_WA        - Optional override for Perth / WA routing
 *   CONTACT_TO_QLD       - Optional override for Brisbane / QLD routing
 *   CONTACT_TO_VIC       - Optional override for Melbourne / VIC routing
 *   CONTACT_FROM_EMAIL   - Verified sender address
 */
export const runtime = "nodejs";
export const maxDuration = 15;

export interface RfqLineItemPayload {
  title: string;
  category: string;
  specs: string;
  qty?: string;
}

interface AttachmentPayload {
  filename: string;
  contentBase64: string;
  contentType?: string;
}

interface ContactPayload {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  industry?: string;
  productInterest?: string;
  office?: string;
  urgency?: string;
  projectPhase?: string;
  message?: string;
  rfqItems?: RfqLineItemPayload[];
  attachment?: AttachmentPayload | null;
  website?: string; // honeypot
  source?: string;
}

const MAX_LENGTHS = {
  name: 200,
  company: 200,
  email: 320,
  phone: 50,
  industry: 100,
  productInterest: 200,
  office: 100,
  urgency: 80,
  projectPhase: 80,
  message: 8000,
  source: 200,
} as const;

const ALLOWED_EXTENSIONS = [".pdf", ".xlsx", ".xls", ".csv"];
const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024; // 4 MB decoded
const MAX_RFQ_ITEMS = 40;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (recentSubmissions.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) return true;
  timestamps.push(now);
  recentSubmissions.set(ip, timestamps);
  return false;
}

function isValidEmail(email: string): boolean {
  if (/[,;\s<>]/.test(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function singleLine(s: string): string {
  return s.replace(/[\r\n\t\v\f\u0000-\u001f\u007f]+/g, " ").trim();
}

function resolveDestinationEmail(office?: string): string {
  const defaultTo = process.env.CONTACT_TO_EMAIL || "salesperth@pfp.com.au";
  if (!office) return defaultTo;
  const normalized = office.toLowerCase();
  if (normalized.includes("brisbane") || normalized.includes("qld")) {
    return process.env.CONTACT_TO_QLD || process.env.CONTACT_TO_EMAIL || "salesqld@pfp.com.au";
  }
  if (normalized.includes("melbourne") || normalized.includes("vic")) {
    return process.env.CONTACT_TO_VIC || process.env.CONTACT_TO_EMAIL || "salesvic@pfp.com.au";
  }
  if (normalized.includes("perth") || normalized.includes("wa")) {
    return process.env.CONTACT_TO_WA || defaultTo;
  }
  return defaultTo;
}

function buildEmailHtml(p: ContactPayload, attachmentFilename?: string): string {
  const isUrgent = p.urgency?.toLowerCase().includes("shutdown") || p.urgency?.toLowerCase().includes("urgent");
  const rows: [string, string | undefined][] = [
    ["Priority / Urgency", p.urgency],
    ["Project Phase", p.projectPhase],
    ["Name", p.name],
    ["Company", p.company],
    ["Email", p.email],
    ["Phone", p.phone],
    ["Regional Office", p.office],
    ["Industry", p.industry],
    ["Product Interest", p.productInterest],
    ["MTO / BOM File", attachmentFilename],
    ["Source Page", p.source],
  ];

  const tableRows = rows
    .filter(([, v]) => v && v.trim())
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;background:#f5f7f4;font-weight:600;color:#15361c;width:170px">${label}</td><td style="padding:8px 12px;border-bottom:1px solid #e6ece4">${escapeHtml(value!)}</td></tr>`
    )
    .join("");

  const rfqBlock =
    p.rfqItems && p.rfqItems.length > 0
      ? `
        <h3 style="color:#15361c;margin:24px 0 8px">Structured RFQ Line Items (${p.rfqItems.length})</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead>
            <tr style="background:#15361c;color:#fff;text-align:left">
              <th style="padding:8px 10px">#</th>
              <th style="padding:8px 10px">System / Item</th>
              <th style="padding:8px 10px">Specification</th>
              <th style="padding:8px 10px">Qty</th>
            </tr>
          </thead>
          <tbody>
            ${p.rfqItems
              .map(
                (item, idx) => `
                  <tr style="border-bottom:1px solid #e6ece4">
                    <td style="padding:8px 10px;color:#666">${idx + 1}</td>
                    <td style="padding:8px 10px;font-weight:600;color:#15361c">${escapeHtml(item.title)}<br/><span style="font-weight:400;color:#666;font-size:11px">${escapeHtml(item.category)}</span></td>
                    <td style="padding:8px 10px;color:#333">${escapeHtml(item.specs)}</td>
                    <td style="padding:8px 10px;color:#333">${escapeHtml(item.qty || "TBC")}</td>
                  </tr>`
              )
              .join("")}
          </tbody>
        </table>`
      : "";

  const message = p.message
    ? `<h3 style="color:#15361c;margin:24px 0 8px">Project Notes / Message</h3><p style="white-space:pre-wrap;line-height:1.6;color:#333;background:#f5f7f4;padding:16px;border-left:3px solid #46b867">${escapeHtml(p.message)}</p>`
    : "";

  const banner = isUrgent
    ? `<div style="background:#b91c1c;color:#fff;padding:10px 14px;border-radius:6px;font-weight:700;font-size:13px;margin-bottom:16px;letter-spacing:0.04em">URGENT SHUTDOWN / RAPID RESPONSE REQUEST</div>`
    : "";

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:680px;margin:0 auto;padding:24px;color:#222">
      ${banner}
      <h2 style="color:#15361c;border-bottom:3px solid #46b867;padding-bottom:8px">New RFQ / Enquiry — PFP Website</h2>
      <table style="width:100%;border-collapse:collapse;margin-top:16px">${tableRows}</table>
      ${rfqBlock}
      ${message}
      <p style="margin-top:32px;font-size:12px;color:#888">Submitted via pfp.com.au RFQ Workbench</p>
    </div>
  `;
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      const host = new URL(origin).hostname;
      const isDevLocal =
        process.env.NODE_ENV !== "production" && (host === "localhost" || host === "127.0.0.1");
      if (
        !isDevLocal &&
        host !== "pfp.com.au" &&
        host !== "www.pfp.com.au" &&
        !host.endsWith(".vercel.app")
      ) {
        return NextResponse.json({ ok: false, error: "Forbidden." }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ ok: false, error: "Forbidden." }, { status: 403 });
    }
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again in a minute." },
      { status: 429 }
    );
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request format." }, { status: 400 });
  }

  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return NextResponse.json({ ok: false, error: "Invalid request format." }, { status: 400 });
  }

  const data = raw as ContactPayload;

  if (typeof data.website === "string" && data.website.trim()) {
    console.warn("[contact] honeypot tripped:", { ip });
    return NextResponse.json({ ok: true });
  }

  const dataRecord = data as unknown as Record<string, unknown>;
  for (const [field, max] of Object.entries(MAX_LENGTHS)) {
    const v = dataRecord[field];
    if (typeof v === "string" && v.length > max) {
      return NextResponse.json(
        { ok: false, error: `${field} exceeds maximum length of ${max} characters.` },
        { status: 400 }
      );
    }
  }

  if (!data.name?.trim() || !data.email?.trim()) {
    return NextResponse.json({ ok: false, error: "Name and email are required." }, { status: 400 });
  }
  if (!isValidEmail(data.email.trim())) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  // Validate optional RFQ items
  const cleanRfqItems: RfqLineItemPayload[] = [];
  if (Array.isArray(data.rfqItems)) {
    if (data.rfqItems.length > MAX_RFQ_ITEMS) {
      return NextResponse.json({ ok: false, error: `Maximum ${MAX_RFQ_ITEMS} RFQ line items allowed.` }, { status: 400 });
    }
    for (const item of data.rfqItems) {
      if (item && typeof item === "object" && typeof item.title === "string") {
        cleanRfqItems.push({
          title: singleLine(item.title).slice(0, 160),
          category: singleLine(String(item.category || "Piping System")).slice(0, 80),
          specs: singleLine(String(item.specs || "")).slice(0, 400),
          qty: item.qty ? singleLine(String(item.qty)).slice(0, 60) : undefined,
        });
      }
    }
  }

  // Validate optional MTO/BOM file attachment
  let validatedAttachment: { filename: string; content: string } | undefined;
  if (data.attachment && typeof data.attachment === "object") {
    const rawName = singleLine(String(data.attachment.filename || "")).replace(/[^a-zA-Z0-9._ -]/g, "_");
    const lowerName = rawName.toLowerCase();
    const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!rawName || !hasValidExt) {
      return NextResponse.json(
        { ok: false, error: "Attachment must be a PDF, XLSX, XLS, or CSV file." },
        { status: 400 }
      );
    }
    const base64 = String(data.attachment.contentBase64 || "").replace(/^data:[^;]+;base64,/, "").trim();
    const approxBytes = Math.floor((base64.length * 3) / 4);
    if (!base64 || approxBytes > MAX_ATTACHMENT_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Attachment must be under 4 MB." },
        { status: 400 }
      );
    }
    validatedAttachment = { filename: rawName.slice(0, 120), content: base64 };
  }

  const sanitized: ContactPayload = {
    name: singleLine(data.name),
    company: data.company ? singleLine(data.company) : undefined,
    email: data.email.trim(),
    phone: data.phone ? singleLine(data.phone) : undefined,
    industry: data.industry ? singleLine(data.industry) : undefined,
    productInterest: data.productInterest ? singleLine(data.productInterest) : undefined,
    office: data.office ? singleLine(data.office) : undefined,
    urgency: data.urgency ? singleLine(data.urgency) : undefined,
    projectPhase: data.projectPhase ? singleLine(data.projectPhase) : undefined,
    message: typeof data.message === "string" ? data.message.trim() : undefined,
    rfqItems: cleanRfqItems,
    source: data.source ? singleLine(data.source) : undefined,
  };

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = resolveDestinationEmail(sanitized.office);
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "PFP Website <onboarding@resend.dev>";

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] CRITICAL: RESEND_API_KEY missing in production");
      return NextResponse.json(
        { ok: false, error: "Email service unavailable. Please call us directly." },
        { status: 503 }
      );
    }
    console.log("[contact] dev mode (no RESEND_API_KEY) — submission accepted", {
      toEmail,
      rfqItemCount: cleanRfqItems.length,
      hasAttachment: Boolean(validatedAttachment),
      urgency: sanitized.urgency,
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true, routedTo: toEmail });
  }

  const urgentPrefix = sanitized.urgency?.toLowerCase().includes("urgent") || sanitized.urgency?.toLowerCase().includes("shutdown")
    ? "[URGENT] "
    : "";
  const rfqSuffix = cleanRfqItems.length > 0 ? ` [${cleanRfqItems.length} RFQ items]` : "";
  const subject = singleLine(
    `${urgentPrefix}RFQ / Enquiry — ${sanitized.name}${sanitized.company ? ` (${sanitized.company})` : ""}${sanitized.productInterest ? ` — ${sanitized.productInterest}` : ""}${rfqSuffix}`
  );

  try {
    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: sanitized.email,
        subject,
        html: buildEmailHtml(sanitized, validatedAttachment?.filename),
        ...(validatedAttachment ? { attachments: [validatedAttachment] } : {}),
      }),
    });

    if (!resp.ok) {
      const errorText = await resp.text();
      console.error("[contact] Resend error:", resp.status, errorText);
      return NextResponse.json(
        { ok: false, error: "Email service temporarily unavailable. Please try again or call us directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, routedTo: toEmail });
  } catch (err) {
    console.error("[contact] handler error:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again or call us directly." },
      { status: 500 }
    );
  }
}
