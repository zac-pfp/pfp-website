"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import OptimizedVideo from "./components/OptimizedVideo";
import SystemSelector from "./components/SystemSelector";
import CapabilityLifecycle from "./components/CapabilityLifecycle";
import PipebaseSpotlight from "./components/PipebaseSpotlight";
import SmartContactSection from "./components/SmartContactSection";
import ProductSpecSheet from "./components/ProductSpecSheet";
import { useRfq } from "./components/RfqContext";
import {
  PRODUCT_CATALOG,
  INDUSTRY_CATALOG,
  CASE_STUDY_PLACEHOLDERS,
  ProductCatalogItem,
  SectorTag,
} from "@/lib/catalog";

const SLIDES = [
  {
    sector: "Energy Sector",
    kicker: "Oil, Gas, LNG, Subsea & Hydrogen",
    lines: [["Engineered", false], ["Global Supply", true], ["Network", false]] as [string, boolean][],
    sub: "API 5L & DNV linepipe, CRA clad bi-metal, exotic valves and specialty subsea fabrication — delivered with full EN 10204 3.2 traceability.",
  },
  {
    sector: "Mining Sector",
    kicker: "Iron Ore, Gold, Lithium, Rare Earths & Base Metals",
    lines: [["Complete", false], ["Mining", true], ["Solutions", false]] as [string, boolean][],
    sub: "Up to 10× wear-life PFP-RX slurry piping, spoolable RTP borefield lines and rapid shutdown mobilisation across WA, QLD & NT.",
  },
  {
    sector: "Chemical Processing",
    kicker: "Acid, Caustic, Solvent & Hydrometallurgy",
    lines: [["Chemical", false], ["Processing", true], ["Expertise", false]] as [string, boolean][],
    sub: "ASTM F1545-15A PTFE, PFA, PVDF & ETFE lined piping fabricated directly from your isometrics — 100% 15 kV spark & hydro tested.",
  },
];

const CLIENT_LOGOS = [
  { src: "/1.png", alt: "Tronox" },
  { src: "/2.png", alt: "Shell" },
  { src: "/3.png", alt: "Rio Tinto" },
  { src: "/4.png", alt: "Woodside Energy" },
  { src: "/5.png", alt: "Santos" },
  { src: "/6.png", alt: "Subsea 7" },
  { src: "/7.png", alt: "Exxon" },
  { src: "/8.png", alt: "South32" },
  { src: "/9.png", alt: "Saipem" },
  { src: "/10.png", alt: "Queensland Alumina" },
  { src: "/11.png", alt: "Mitsui EP" },
  { src: "/12.png", alt: "Chevron" },
  { src: "/13.png", alt: "Lynas Rare Earths" },
  { src: "/14.png", alt: "INPEX" },
  { src: "/15.png", alt: "BHP" },
];

function scrollToEl(selector: string) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Home() {
  const { addItem, openDrawer } = useRfq();
  const [curSlide, setCurSlide] = useState(0);
  const [headlineOpacity, setHeadlineOpacity] = useState(1);
  const [sectorFilter, setSectorFilter] = useState<"all" | SectorTag>("all");
  const [activeSpecSheet, setActiveSpecSheet] = useState<ProductCatalogItem | null>(null);

  const slideTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const marqueeOuterRef = useRef<HTMLDivElement>(null);

  const goToSlide = useCallback((i: number) => {
    const next = ((i % 3) + 3) % 3;
    setHeadlineOpacity(0);
    setTimeout(() => {
      setCurSlide(next);
      setHeadlineOpacity(1);
    }, 280);
  }, []);

  const resetSlideTimer = useCallback(() => {
    if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    slideTimerRef.current = setInterval(() => {
      setHeadlineOpacity(0);
      setTimeout(() => {
        setCurSlide((prev) => (prev + 1) % 3);
        setHeadlineOpacity(1);
      }, 280);
    }, 7500);
  }, []);

  useEffect(() => {
    resetSlideTimer();
    return () => {
      if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    };
  }, [resetSlideTimer]);

  // Client logo marquee animation
  useEffect(() => {
    const outer = marqueeOuterRef.current;
    const track = marqueeTrackRef.current;
    if (!outer || !track) return;

    let off = 0;
    let dragging = false;
    let startX = 0;
    let vel = 0;
    let lastX = 0;
    let raf: number;

    function getHalf() {
      return track!.scrollWidth / 2;
    }

    function loop() {
      if (!dragging) {
        off += 0.45;
        const h = getHalf();
        if (off >= h) off -= h;
        track!.style.transform = `translateX(-${off}px)`;
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    const onDown = (e: MouseEvent) => {
      dragging = true;
      outer!.classList.add("grabbing");
      startX = e.clientX;
      lastX = e.clientX;
      cancelAnimationFrame(raf);
    };
    const onMove = (e: MouseEvent) => {
      if (!dragging) return;
      const h = getHalf();
      off += (startX - e.clientX) * 0.85;
      vel = e.clientX - lastX;
      lastX = e.clientX;
      if (off < 0) off += h;
      if (off >= h) off -= h;
      track!.style.transform = `translateX(-${off}px)`;
      startX = e.clientX;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      outer!.classList.remove("grabbing");
      const go = () => {
        const h = getHalf();
        if (Math.abs(vel) > 0.3) {
          off -= vel * 0.5;
          vel *= 0.92;
          if (off < 0) off += h;
          if (off >= h) off -= h;
          track!.style.transform = `translateX(-${off}px)`;
          requestAnimationFrame(go);
        } else {
          raf = requestAnimationFrame(loop);
        }
      };
      requestAnimationFrame(go);
    };

    outer.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);

    return () => {
      cancelAnimationFrame(raf);
      outer.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const filteredProducts =
    sectorFilter === "all"
      ? PRODUCT_CATALOG
      : PRODUCT_CATALOG.filter((p) => p.sectors.includes(sectorFilter));

  const slide = SLIDES[curSlide];

  return (
    <>
      <Nav />

      {/* PRECISION INDUSTRIAL HERO */}
      <section
        className="v2-hero"
        id="hero"
        onMouseEnter={() => {
          if (slideTimerRef.current) clearInterval(slideTimerRef.current);
        }}
        onMouseLeave={resetSlideTimer}
      >
        {/* Active-slide-only video loading saves ~5 MB on initial page load */}
        <div className={`hero-slide${curSlide === 0 ? " active" : ""}`}>
          <OptimizedVideo src="/hero-energy.mp4" className="hero-video" priority active={curSlide === 0} />
        </div>
        <div className={`hero-slide${curSlide === 1 ? " active" : ""}`}>
          <OptimizedVideo src="/hero-mining.mp4" className="hero-video" priority active={curSlide === 1} />
        </div>
        <div className={`hero-slide${curSlide === 2 ? " active" : ""}`}>
          <OptimizedVideo src="/hero-chemical.mp4" className="hero-video" priority active={curSlide === 2} noWebm />
        </div>

        <div className="v2-hero-overlay" />
        <div className="v2-blueprint-grid" aria-hidden="true" />

        <div className="v2-hero-inner">
          <div className="v2-hero-top-row">
            <Image
              src="/Primary_Wordmark_Green_White_RGB.png"
              alt="PFP (Aust) Pty Ltd"
              width={320}
              height={136}
              priority
              className="v2-hero-wordmark"
            />
            <span className="v2-hero-pill">100% Australian Owned · Est. 1987 · ISO 9001:2015</span>
          </div>

          <div className="hero-tabs v2-hero-tabs">
            {SLIDES.map((s, i) => (
              <button
                key={s.sector}
                type="button"
                className={`hero-tab v2-tab-reset${curSlide === i ? " active" : ""}`}
                onClick={() => {
                  goToSlide(i);
                  resetSlideTimer();
                }}
              >
                <span className="tab-dot"></span>
                {s.sector}
              </button>
            ))}
          </div>

          <div className="v2-hero-copy" style={{ opacity: headlineOpacity }}>
            <div className="v2-hero-kicker">{slide.kicker}</div>
            <h1 className="v2-hero-h1">
              {slide.lines.map(([text, dim], i) => (
                <span key={i} className={`line${dim ? " dim" : ""}`}>
                  {text}
                </span>
              ))}
            </h1>
            <p className="v2-hero-sub">{slide.sub}</p>
          </div>

          <div className="v2-hero-actions">
            <button type="button" className="v2-btn-primary v2-btn-lg" onClick={() => scrollToEl("#selector")}>
              Launch System Selector →
            </button>
            <button type="button" className="v2-btn-secondary v2-btn-lg" onClick={openDrawer}>
              Submit RFQ / Upload MTO
            </button>
            <Link href="/tools" className="v2-btn-ghost v2-btn-lg">
              Engineering Calculators
            </Link>
          </div>
        </div>

        {/* AUTHORITY PROOF BAR */}
        <div className="v2-proof-bar">
          <div className="v2-proof-inner">
            <div className="v2-proof-item">
              <strong>Since 1987</strong>
              <span>38+ Years in WA &amp; Australia</span>
            </div>
            <div className="v2-proof-item">
              <strong>$250M+</strong>
              <span>Major Project Supply Delivered</span>
            </div>
            <div className="v2-proof-item">
              <strong>100% Australian</strong>
              <span>Founder-Owned · Lean Decisions</span>
            </div>
            <div className="v2-proof-item">
              <strong>ISO 9001:2015</strong>
              <span>Bureau Veritas AU007245-1</span>
            </div>
            <div className="v2-proof-item">
              <strong>Pipebase QMS</strong>
              <span>Full Heat-Number Traceability</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SYSTEM SELECTOR */}
      <SystemSelector />

      {/* FILTERABLE ENGINEERED PRODUCT MATRIX */}
      <section className="v2-products-section" id="products">
        <div className="v2-container">
          <div className="v2-products-head">
            <div>
              <span className="v2-eyebrow">8 Engineered Product Systems</span>
              <h2 className="v2-h2">
                Full-Envelope <span className="v2-green">Piping &amp; Equipment</span> Supply
              </h2>
            </div>

            <div className="v2-filter-bar" role="tablist" aria-label="Filter products by sector">
              {[
                { id: "all", label: "All Systems (8)" },
                { id: "energy", label: "Energy & LNG" },
                { id: "mining", label: "Mining & Slurry" },
                { id: "chemical", label: "Chemical & Acid" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={sectorFilter === tab.id}
                  className={`v2-filter-btn${sectorFilter === tab.id ? " active" : ""}`}
                  onClick={() => setSectorFilter(tab.id as "all" | SectorTag)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="v2-prod-grid">
            {filteredProducts.map((p) => (
              <article key={p.slug} className="v2-prod-card">
                <Link href={p.href} className="v2-prod-img-wrap">
                  <Image
                    src={p.cardImage}
                    alt={p.title}
                    width={520}
                    height={320}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <span className="v2-prod-std-badge">{p.keySpecs.standards}</span>
                </Link>

                <div className="v2-prod-body">
                  <h3>
                    <Link href={p.href}>{p.shortTitle}</Link>
                  </h3>
                  <p>{p.tagline}</p>

                  <div className="v2-prod-spec-mini">
                    <div>
                      <span>Sizes</span>
                      <strong>{p.keySpecs.sizes}</strong>
                    </div>
                    <div>
                      <span>Rating</span>
                      <strong>{p.keySpecs.pressure}</strong>
                    </div>
                  </div>

                  <div className="v2-prod-card-actions">
                    <Link href={p.href} className="v2-card-link">
                      Explore System →
                    </Link>
                    <div className="v2-card-util-btns">
                      <button
                        type="button"
                        className="v2-mini-btn"
                        onClick={() => setActiveSpecSheet(p)}
                        title="Open printable Technical Data Sheet"
                      >
                        Spec Sheet
                      </button>
                      <button
                        type="button"
                        className="v2-mini-btn v2-mini-btn-green"
                        onClick={() =>
                          addItem({
                            title: p.title,
                            category: "Product Catalogue",
                            specs: `${p.keySpecs.sizes} · ${p.keySpecs.pressure} · ${p.keySpecs.standards}`,
                          })
                        }
                      >
                        + RFQ
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 6-STAGE PROJECT LIFECYCLE */}
      <CapabilityLifecycle />

      {/* PIPEBASE QMS SPOTLIGHT */}
      <PipebaseSpotlight compact />

      {/* ENGINEERING TOOLS SUITE BANNER */}
      <section className="v2-tools-banner">
        <div className="v2-container">
          <div className="v2-tools-banner-grid">
            <div>
              <span className="v2-eyebrow">Built for Piping &amp; Process Engineers</span>
              <h2 className="v2-h2">
                Free Australian <span className="v2-green">Engineering Suite</span> — Wired to Your RFQ
              </h2>
              <p className="v2-lead">
                Calculate multi-alloy pipe mass, Barlow design pressure and Concrete Weight Coating, inspect every ASME B36.10M / B36.19M schedule, model PFP-RX slurry wear-life ROI, or match fluoropolymer linings — then push any line item straight into your RFQ package.
              </p>
              <Link href="/tools" className="v2-btn-primary">
                Open Engineering Suite →
              </Link>
            </div>
            <div className="v2-tools-cards">
              <Link href="/tools?tab=calculator" className="v2-tool-mini-card">
                <span className="v2-step-num">01</span>
                <h4>Multi-Alloy Weight &amp; Barlow Pressure</h4>
                <p>8 alloy densities (A106B to Titanium Gr.2) + Concrete Weight Coating</p>
              </Link>
              <Link href="/tools?tab=schedule" className="v2-tool-mini-card">
                <span className="v2-step-num">02</span>
                <h4>Interactive ASME Schedule Matrix</h4>
                <p>Click any NPS × Schedule cell for OD, ID, kg/m, L/m &amp; one-click RFQ</p>
              </Link>
              <Link href="/tools?tab=wear" className="v2-tool-mini-card">
                <span className="v2-step-num">03</span>
                <h4>PFP-RX Wear-Life &amp; ROI Estimator</h4>
                <p>Built on real Ring Rope Abrasion lab data vs X65 steel, HDPE &amp; rubber</p>
              </Link>
              <Link href="/tools?tab=liner" className="v2-tool-mini-card">
                <span className="v2-step-num">04</span>
                <h4>Fluoropolymer Chemical Selector</h4>
                <p>Match PTFE, PFA, PVDF, ETFE, PP &amp; HDPE against media &amp; temperature</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES WE SERVE (SWAPPED IMAGES FIXED) */}
      <section className="v2-industries-section" id="industries">
        <div className="v2-container">
          <div className="v2-section-head">
            <span className="v2-eyebrow">Sector Expertise</span>
            <h2 className="v2-h2">
              <span className="v2-green">Industries</span> We Serve
            </h2>
          </div>

          <div className="v2-ind-grid">
            {INDUSTRY_CATALOG.map((ind) => (
              <Link key={ind.slug} href={ind.href} className="v2-ind-card">
                <div className="v2-ind-img">
                  <Image
                    src={ind.image}
                    alt={ind.alt}
                    width={520}
                    height={360}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div className="v2-ind-shade" />
                </div>
                <div className="v2-ind-body">
                  <h3>{ind.title}</h3>
                  <p>{ind.summary}</p>
                  <div className="v2-ind-tags">
                    {ind.keySystems.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <span className="v2-ind-cta">Explore {ind.title} →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT PROOF / CASE STUDIES (STAGING PLACEHOLDERS) */}
      <section className="v2-cases-section" id="projects">
        <div className="v2-container">
          <div className="v2-section-head v2-section-head-light">
            <span className="v2-eyebrow v2-eyebrow-dark">Proven Delivery · $250M+ Track Record</span>
            <h2 className="v2-h2 v2-h2-dark">
              Featured <span className="v2-green">Project Case Studies</span>
            </h2>
            <p className="v2-lead v2-lead-dark">
              Structured engineering proof cards ready for your verified PFP project data (named or anonymized by sector).
            </p>
          </div>

          <div className="v2-cases-grid">
            {CASE_STUDY_PLACEHOLDERS.map((cs) => (
              <article key={cs.id} className="v2-case-card">
                <div className="v2-case-top">
                  <span className="v2-case-sector">{cs.sector}</span>
                  <span className="v2-placeholder-badge">STAGING PLACEHOLDER</span>
                </div>
                <h3>{cs.title}</h3>
                <p className="v2-case-challenge">{cs.challenge}</p>
                <p className="v2-case-solution">
                  <strong>PFP Approach:</strong> {cs.solution}
                </p>
                <div className="v2-case-metric">{cs.metricPlaceholder}</div>
                <div className="v2-case-foot">
                  <Link href={`/products/${cs.systemSlug}`}>System: {cs.systemLabel} →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS MARQUEE */}
      <section className="clients">
        <div className="sec-lbl dark" style={{ marginBottom: 32 }}>
          Trusted By Australia&apos;s Tier-1 Operators &amp; EPCs
        </div>
        <div className="marquee-outer" ref={marqueeOuterRef}>
          <div className="marquee-track" ref={marqueeTrackRef}>
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, i) => (
              <div key={i} className="client-logo-item">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={640}
                  height={240}
                  draggable={false}
                  style={{ height: 60, width: "auto", objectFit: "contain" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SMART RFQ WORKBENCH */}
      <SmartContactSection id="contact" />

      <Footer />

      {/* Printable Technical Spec Sheet Modal */}
      <ProductSpecSheet product={activeSpecSheet} onClose={() => setActiveSpecSheet(null)} />
    </>
  );
}
