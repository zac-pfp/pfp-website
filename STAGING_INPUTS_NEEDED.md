# Staging Inputs Needed Before Merging to `main`

Every visual, interactive, and engineering upgrade is now live on the `staging` branch. All areas requiring real, verified PFP data are explicitly marked on-page with **`STAGING PLACEHOLDER`** badges so nothing fabricated can accidentally ship to production.

Here is the exact checklist of inputs to drop in before merging `staging` → `main`:

---

## 1. Project Case Studies (Homepage `#projects`)
- **File:** `src/lib/catalog.ts` → `CASE_STUDY_PLACEHOLDERS`
- **What we need:** 3–6 real PFP project snapshots (named or anonymized by sector — e.g. *"WA Iron Ore Tailings Line"*, *"Offshore LNG Sour-Service CRA Package"*, *"Chemical Acid Circuit Spooling"*):
  - Sector & region
  - Engineering challenge (1–2 sentences)
  - PFP solution delivered
  - Verified outcome metric (e.g., wear-life multiplier, tonnes delivered, shutdown days saved, zero NCRs)

## 2. Pipebase QMS Screenshot & Verified Metrics (Homepage `#pipebase` & `/quality`)
- **File:** `src/app/components/PipebaseSpotlight.tsx`
- **What we need:**
  - 1 clean, anonymized screenshot of the Pipebase interface (e.g., Order Traceability / MDR Register view) saved into `public/pipebase-preview.png`
  - 3 verified headline metrics (e.g. total MTRs/certificates tracked, on-time MDR handover %, number of qualified global mills)

## 3. Vendor Pre-Qualification PDFs (`/quality#prequal`)
- **File:** `src/app/quality/page.tsx` + `public/brochures/`
- **What we already have live:** 2026 Bureau Veritas ISO 9001:2015 Certificate (`AU007245-1`), Energy Sector Brochure, Mining & Process Brochure.
- **Optional files to drop in:**
  - Corporate Capability Statement PDF
  - Certificate of Currency (Public & Products Liability / WorkCover)
  - Signed Quality & HSE Policy Statement PDF

## 4. Standalone Product Brochures (`/resources` & Product Pages)
- **File:** `src/lib/catalog.ts` (`brochureUrl`, `brochureCover`) + `public/brochures/`
- **Already live:** `PFP-RX Wear Resistant Piping`, `Energy Sector` (linked to Linepipe, RTP, Bi-Metal), `Mining & Process` (linked to PTFE Lined).
- **Optional standalone brochures to drop in:** Pipe Fittings & Valves, Heat Exchangers, Specialty Fabrication (interactive printable Technical Data Sheets are already live for all 8 product lines).

## 5. 2021–2026 Company Milestones & Leadership (`/about`)
- **File:** `src/app/about/page.tsx` (Heritage & Milestones section)
- **What we need:** 1–3 highlights from 2021–2026 (e.g., Bibra Lake HQ/warehouse expansion, PFP-RX rollout, Pipebase upgrades, key leadership/engineering team bios if desired).

## 6. Regional Email Routing Env Vars (Vercel)
- **File:** `src/app/api/contact/route.ts`
- Already wired to route Perth/WA, Brisbane/QLD, and Melbourne/VIC enquiries + MTO file attachments cleanly via Resend.
- Confirm these Vercel env vars on production/preview when ready:
  - `RESEND_API_KEY`
  - `CONTACT_TO_EMAIL` (default fallback: `salesperth@pfp.com.au`)
  - Optional per-desk overrides: `CONTACT_TO_WA`, `CONTACT_TO_QLD`, `CONTACT_TO_VIC`
  - `CONTACT_FROM_EMAIL` (verified `pfp.com.au` sender)
