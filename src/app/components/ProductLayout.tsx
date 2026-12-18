"use client";

import { useEffect, useState, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Nav from "./Nav";
import Footer from "./Footer";
import BrochurePreview from "./BrochurePreview";
import SmartContactSection from "./SmartContactSection";
import ProductSpecSheet from "./ProductSpecSheet";
import { ArrowRight } from "./Icons";
import { useRfq } from "./RfqContext";
import { PRODUCT_CATALOG, ProductCatalogItem } from "@/lib/catalog";

interface ProductLayoutProps {
  title: string;
  subtitle?: string;
  blurb: string;
  heroImage: string;
  heroImageAlt: string;
  /** Retained for backwards compatibility — all product pages now render the Precision Industrial photographic hero. */
  heroVariant?: "image" | "mesh";
  heroSeed?: number;
  brochureUrl?: string;
  brochurePreview?: string;
  brochurePreviewAlt?: string;
  children: ReactNode;
}

export default function ProductLayout({
  title,
  subtitle,
  blurb,
  heroImage,
  heroImageAlt,
  brochureUrl,
  brochurePreview,
  brochurePreviewAlt,
  children,
}: ProductLayoutProps) {
  const pathname = usePathname();
  const { addItem, openDrawer } = useRfq();
  const [specOpen, setSpecOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const slug = pathname?.split("/").filter(Boolean).pop() || "";
  const catalogItem: ProductCatalogItem | undefined = PRODUCT_CATALOG.find((p) => p.slug === slug);

  const effectiveBrochureUrl = brochureUrl || catalogItem?.brochureUrl;
  const effectiveBrochureCover = brochurePreview || catalogItem?.brochureCover;
  const effectiveHeroImage = catalogItem?.heroImage || heroImage;

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("on");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".rv").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  function handleAddProductToRfq() {
    addItem({
      title: catalogItem?.title || title.replace(/\.$/, ""),
      category: "Product Specification",
      specs: catalogItem
        ? `${catalogItem.keySpecs.sizes} · ${catalogItem.keySpecs.pressure} · ${catalogItem.keySpecs.standards}`
        : blurb.slice(0, 140),
    });
    openDrawer();
  }

  return (
    <>
      <Nav />

      {/* PRECISION INDUSTRIAL PHOTOGRAPHIC HERO (Replaces EtheralShadow / framerusercontent.com) */}
      <section className="v2-prod-hero">
        <Image
          src={effectiveHeroImage}
          alt={heroImageAlt}
          fill
          priority
          style={{ objectFit: "cover" }}
        />
        <div className="v2-prod-hero-overlay" />
        <div className="v2-blueprint-grid" aria-hidden="true" />

        <div className="v2-prod-hero-inner">
          <div className="v2-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/#products">Products</Link>
            <span>/</span>
            <span>{catalogItem?.shortTitle || title.replace(/\.$/, "")}</span>
          </div>

          {subtitle && <span className="v2-eyebrow">{subtitle}</span>}
          <h1 className="v2-prod-hero-title">{title}</h1>
          <p className="v2-prod-hero-blurb">{blurb}</p>

          <div className="v2-prod-hero-actions">
            <button type="button" className="v2-btn-primary" onClick={handleAddProductToRfq}>
              + Add System to RFQ Package
            </button>
            {catalogItem && (
              <button type="button" className="v2-btn-secondary" onClick={() => setSpecOpen(true)}>
                View Printable Spec Sheet
              </button>
            )}
            <Link href="#product-contact" className="v2-btn-ghost">
              Upload MTO / Enquire →
            </Link>
          </div>

          {/* KEY ENGINEERING SPEC STRIP */}
          {catalogItem && (
            <div className="v2-prod-spec-strip">
              <div>
                <span>Size Range</span>
                <strong>{catalogItem.keySpecs.sizes}</strong>
              </div>
              <div>
                <span>Pressure / Class</span>
                <strong>{catalogItem.keySpecs.pressure}</strong>
              </div>
              <div>
                <span>Temperature / Duty</span>
                <strong>{catalogItem.keySpecs.temperature}</strong>
              </div>
              <div>
                <span>Standards &amp; QA</span>
                <strong>{catalogItem.keySpecs.standards}</strong>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PRODUCT-SPECIFIC CONTENT */}
      {children}

      {/* TECHNICAL FAQ ACCORDION */}
      {catalogItem && catalogItem.faqs.length > 0 && (
        <section className="v2-faq-section">
          <div className="v2-container">
            <span className="v2-eyebrow">Engineering Q&amp;A</span>
            <h2 className="v2-h2">
              Technical <span className="v2-green">Questions</span> — {catalogItem.shortTitle}
            </h2>
            <div className="v2-faq-list">
              {catalogItem.faqs.map((faq, idx) => (
                <div key={faq.q} className={`v2-faq-item${openFaq === idx ? " open" : ""}`}>
                  <button
                    type="button"
                    className="v2-faq-q"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    aria-expanded={openFaq === idx}
                  >
                    <span>{faq.q}</span>
                    <span className="v2-faq-plus">{openFaq === idx ? "−" : "+"}</span>
                  </button>
                  {openFaq === idx && <div className="v2-faq-a">{faq.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BROCHURE / INTERACTIVE DATASHEET CTA */}
      <section className="prod-catalogue-section">
        <div className="prod-container">
          <div className={`prod-catalogue-inner rv${effectiveBrochureCover ? " with-preview" : ""}`}>
            <div className="prod-catalogue-text">
              <span className="prod-accent-label">Technical Documentation</span>
              <h2 className="prod-catalogue-h2">
                {effectiveBrochureUrl ? "Download brochure or print technical spec sheet." : "Print technical spec sheet or request bespoke datasheet."}
              </h2>
              <p className="prod-catalogue-desc">
                Access engineering parameters, compliance standards and Pipebase QA documentation for {title.replace(/\.$/, "")}.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 12 }}>
                {catalogItem && (
                  <button type="button" className="v2-btn-primary" onClick={() => setSpecOpen(true)}>
                    Open Technical Spec Sheet (Print / PDF)
                  </button>
                )}
                {effectiveBrochureUrl ? (
                  <a
                    href={effectiveBrochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v2-btn-secondary"
                  >
                    Download Brochure PDF <ArrowRight />
                  </a>
                ) : (
                  <span className="v2-placeholder-badge" style={{ alignSelf: "center" }}>
                    STAGING PLACEHOLDER · DEDICATED PRODUCT BROCHURE PDF AWAITING PFP FILE
                  </span>
                )}
              </div>
            </div>
            {effectiveBrochureUrl && effectiveBrochureCover && (
              <div className="prod-catalogue-preview">
                <BrochurePreview
                  pdfHref={effectiveBrochureUrl}
                  coverSrc={effectiveBrochureCover}
                  coverAlt={brochurePreviewAlt || `${title} brochure cover`}
                  hoverLabel="Download PDF"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SMART RFQ WORKBENCH */}
      <SmartContactSection
        id="product-contact"
        productInterest={title.replace(/\.$/, "")}
        heading={`Quote ${catalogItem?.shortTitle || title.replace(/\.$/, "")}`}
        subheading={`Upload your MTO, isometric drawings, or operating conditions for ${title.replace(/\.$/, "").toLowerCase()}. Routed directly to our Perth, Brisbane or Melbourne engineering desks.`}
      />

      <Footer />

      <ProductSpecSheet product={specOpen && catalogItem ? catalogItem : null} onClose={() => setSpecOpen(false)} />
    </>
  );
}
