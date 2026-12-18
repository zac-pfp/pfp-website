import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "Quality, Pipebase QMS & Vendor Pre-Qualification",
  description:
    "ISO 9001:2015 Bureau Veritas certified (AU007245-1) with proprietary Pipebase QMS traceability, EN 10204 3.1/3.2 MDRs, and 60-second vendor pre-qualification for Australian EPCs and operators.",
  alternates: { canonical: "/quality" },
};

export default function QualityLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Quality & Pipebase QMS", url: "/quality" },
        ])}
      />
      {children}
    </>
  );
}
