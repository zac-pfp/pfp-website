"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCT_CATALOG } from "@/lib/catalog";
import { useRfq } from "./RfqContext";

export default function Footer() {
  const { openDrawer, items } = useRfq();

  return (
    <footer className="v2-footer">
      <div className="v2-foot-grid">
        <div>
          <div className="foot-logo">
            <Image src="/Primary_Wordmark_Green_White_RGB.png" alt="PFP (Aust)" width={240} height={56} style={{ height: 52, width: "auto" }} />
          </div>
          <p className="v2-foot-tagline">
            100% Australian-owned engineered piping, valve, lining &amp; fabrication project supply specialist since 1987.
          </p>
          <div className="v2-foot-ctas">
            <button type="button" className="foot-cta" onClick={openDrawer} style={{ border: "none", cursor: "pointer" }}>
              Open RFQ Workbench{items.length > 0 ? ` (${items.length})` : ""}
            </button>
            <a
              href="/brochures/pfp-bv-iso9001-certificate-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="v2-foot-cert-link"
            >
              ISO 9001:2015 Cert ↗
            </a>
          </div>
        </div>

        <div className="foot-col">
          <h4>Product Systems</h4>
          <ul className="foot-links">
            {PRODUCT_CATALOG.map((p) => (
              <li key={p.slug}>
                <Link href={p.href}>{p.shortTitle}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="foot-col">
          <h4>Engineering &amp; Quality</h4>
          <ul className="foot-links">
            <li><Link href="/#selector">System Selector</Link></li>
            <li><Link href="/tools">Engineering Tools Suite</Link></li>
            <li><Link href="/quality">Quality &amp; Pipebase QMS</Link></li>
            <li><Link href="/resources">Spec Sheets &amp; Brochures</Link></li>
            <li><Link href="/industries/energy">Energy Sector</Link></li>
            <li><Link href="/industries/mining">Mining Sector</Link></li>
            <li><Link href="/industries/chemical-processing">Chemical Processing</Link></li>
            <li><Link href="/about">About PFP (Aust)</Link></li>
          </ul>
        </div>

        <div className="foot-col">
          <h4>Australian Offices</h4>
          <div className="foot-addr">
            <strong>Perth (Head Office)</strong><br />
            Unit 1, 245 Barrington Street<br />
            Bibra Lake WA 6163<br />
            <a href="tel:+61863990600">+61 8 6399 0600</a><br />
            <a href="mailto:salesperth@pfp.com.au">salesperth@pfp.com.au</a><br /><br />
            <strong>Brisbane · Melbourne</strong><br />
            <a href="tel:+61414035166">+61 414 035 166</a><br />
            <a href="mailto:salesqld@pfp.com.au">salesqld@pfp.com.au</a> · <a href="mailto:salesvic@pfp.com.au">salesvic@pfp.com.au</a><br /><br />
            ABN 31 062 673 223
          </div>
        </div>
      </div>

      <div className="foot-bottom">
        <p>&copy; 2026 PFP (Aust) Pty Ltd. All rights reserved.</p>
        <p>ISO 9001:2015 — Bureau Veritas Certified (AU007245-1) · Powered by Pipebase QMS</p>
      </div>
    </footer>
  );
}
