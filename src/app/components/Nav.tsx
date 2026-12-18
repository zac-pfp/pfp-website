"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCT_CATALOG, INDUSTRY_CATALOG } from "@/lib/catalog";
import { useRfq } from "./RfqContext";

export default function Nav() {
  const { items, openDrawer } = useRfq();
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileIndOpen, setMobileIndOpen] = useState(false);
  const [mobileProdOpen, setMobileProdOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("#solDrop") && !target.closest("#dropdown")) {
        setDropOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav className={navScrolled ? "scrolled" : ""}>
        <div className="nav-inner">
          <Link href="/" className="nav-logo" aria-label="PFP (Aust) Home">
            <Image src="/PFP_Circle_Green_RGB.png" alt="PFP" width={36} height={36} style={{ height: 36, width: "auto" }} />
          </Link>

          <div className="nav-left">
            <div style={{ position: "relative" }}>
              <button
                type="button"
                className={`nav-link has-drop v2-nav-btn${dropOpen ? " open" : ""}`}
                id="solDrop"
                onClick={() => setDropOpen(!dropOpen)}
                aria-expanded={dropOpen}
              >
                Solutions
              </button>
              <div className={`dropdown v2-mega-drop${dropOpen ? " open" : ""}`} id="dropdown">
                <div className="drop-col">
                  <h4>Industries</h4>
                  {INDUSTRY_CATALOG.map((ind) => (
                    <Link key={ind.slug} href={ind.href} className="drop-item" onClick={() => setDropOpen(false)}>
                      <span className="di-dot"></span>
                      {ind.title}
                    </Link>
                  ))}
                  <div className="v2-drop-callout">
                    <span>Not sure which system fits?</span>
                    <Link href="/#selector" onClick={() => setDropOpen(false)}>
                      Launch System Selector →
                    </Link>
                  </div>
                </div>
                <div className="drop-col">
                  <h4>Products &amp; Systems</h4>
                  {PRODUCT_CATALOG.map((p) => (
                    <Link key={p.slug} href={p.href} className="drop-item" onClick={() => setDropOpen(false)}>
                      <span className="di-dot"></span>
                      {p.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/tools" className="nav-link">
              Engineering Tools
            </Link>
            <Link href="/quality" className="nav-link">
              Quality &amp; Pipebase
            </Link>
            <Link href="/resources" className="nav-link">
              Specs &amp; Resources
            </Link>
            <Link href="/about" className="nav-link">
              About
            </Link>
          </div>

          <div className="nav-right">
            <button
              type="button"
              className={`v2-nav-rfq-btn${items.length > 0 ? " has-items" : ""}`}
              onClick={openDrawer}
              aria-label={`Open RFQ Package (${items.length} items)`}
            >
              <span>RFQ Package</span>
              <span className="v2-nav-rfq-count">{items.length}</span>
            </button>
            <Link href="/#contact" className="btn-contact">
              Submit RFQ
            </Link>
            <button
              type="button"
              className={`hamburger${mobileOpen ? " active" : ""}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              style={{ background: "transparent", border: "none" }}
            >
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div className={`mobile-menu${mobileOpen ? " open" : ""}`}>
        <div className="mobile-menu-inner">
          <Link href="/#selector" className="mobile-link" onClick={() => setMobileOpen(false)}>
            System Selector
          </Link>
          <div className="mobile-link" onClick={() => setMobileIndOpen(!mobileIndOpen)}>
            Industries
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginLeft: 8, transform: mobileIndOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
          {mobileIndOpen && (
            <div className="mobile-sub">
              {INDUSTRY_CATALOG.map((ind) => (
                <Link key={ind.slug} href={ind.href} className="mobile-sub-link" onClick={() => setMobileOpen(false)}>
                  {ind.title}
                </Link>
              ))}
            </div>
          )}
          <div className="mobile-link" onClick={() => setMobileProdOpen(!mobileProdOpen)}>
            Products &amp; Systems
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginLeft: 8, transform: mobileProdOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
          {mobileProdOpen && (
            <div className="mobile-sub">
              {PRODUCT_CATALOG.map((p) => (
                <Link key={p.slug} href={p.href} className="mobile-sub-link" onClick={() => setMobileOpen(false)}>
                  {p.shortTitle}
                </Link>
              ))}
            </div>
          )}
          <Link href="/tools" className="mobile-link" onClick={() => setMobileOpen(false)}>
            Engineering Tools
          </Link>
          <Link href="/quality" className="mobile-link" onClick={() => setMobileOpen(false)}>
            Quality &amp; Pipebase
          </Link>
          <Link href="/resources" className="mobile-link" onClick={() => setMobileOpen(false)}>
            Specs &amp; Resources
          </Link>
          <Link href="/about" className="mobile-link" onClick={() => setMobileOpen(false)}>
            About Us
          </Link>
          <button
            type="button"
            className="mobile-link mobile-contact-btn"
            style={{ width: "100%", border: "none", cursor: "pointer" }}
            onClick={() => {
              setMobileOpen(false);
              openDrawer();
            }}
          >
            RFQ Package ({items.length})
          </button>
        </div>
      </div>
    </>
  );
}
