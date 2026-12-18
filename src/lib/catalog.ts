export type SectorTag = "energy" | "mining" | "chemical";

export interface SpecRow {
  parameter: string;
  specification: string;
}

export interface ProductFaq {
  q: string;
  a: string;
}

export interface ProductCatalogItem {
  slug: string;
  href: string;
  shortTitle: string;
  title: string;
  tagline: string;
  sectors: SectorTag[];
  heroImage: string;
  cardImage: string;
  keySpecs: {
    sizes: string;
    pressure: string;
    temperature: string;
    standards: string;
  };
  summary: string;
  datasheetRows: SpecRow[];
  typicalApplications: string[];
  brochureUrl?: string;
  brochureCover?: string;
  brochureStatus: "available" | "placeholder";
  faqs: ProductFaq[];
}

export const PRODUCT_CATALOG: ProductCatalogItem[] = [
  {
    slug: "pipe-fittings-valves",
    href: "/products/pipe-fittings-valves",
    shortTitle: "Pipes, Fittings & Valves",
    title: "Pipe Fittings & Valves",
    tagline: "Carbon steel, stainless, duplex, super duplex & exotic alloy piping packages",
    sectors: ["energy", "mining", "chemical"],
    heroImage: "/PIPES__FITTINGS___VALVES.jpeg",
    cardImage: "/pfv-about.jpg",
    keySpecs: {
      sizes: '½" – 60"',
      pressure: "ANSI 150 – 2500 / API",
      temperature: "-200 °C to 1000 °C+",
      standards: "ASME, ASTM, API, MSS, DIN",
    },
    summary:
      "Tailored bulk piping, fittings, flanges, bolting, couplings and actuated valve packages across standard and exotic alloys with full mill certification and Pipebase traceability.",
    datasheetRows: [
      { parameter: "Size Range", specification: '½" – 60" (DN15 – DN1500), standard, non-standard & heavy wall' },
      { parameter: "Carbon Steel Grades", specification: "ASTM A106 Gr.B, A333 Gr.6, API 5L X42–X80, A350 LF2, A105, A234 WPB" },
      { parameter: "Stainless Steel Grades", specification: "304/304L, 316/316L, 321, 347, 310S, 904L" },
      { parameter: "Duplex & Super Duplex", specification: "2205 (UNS S31803/S32205), 2507 (UNS S32750), Lean Duplex 2101, Zeron 100" },
      { parameter: "Exotic Alloys", specification: "Hastelloy C-276, Inconel 625/825, Titanium Gr.2/Gr.5, Monel 400, Alloy 20" },
      { parameter: "Valves & Actuation", specification: "Gate, Globe, Check, Ball, Butterfly & Specialty; manual & automated" },
      { parameter: "Flanges & Bolting", specification: "WN, SO, BL, LJ, SW, TH, Orifice (RF, RTJ, FF); B7/L7, duplex & alloy stud bolts" },
      { parameter: "Certification", specification: "EN 10204 3.1 / 3.2, NACE MR0175 / ISO 15156, PMI & NDT as specified" },
    ],
    typicalApplications: [
      "LNG trains, offshore platforms & gas compression facilities",
      "Mineral processing plants & refinery process units",
      "Urgent shutdowns, brownfield tie-ins & MTO bulk supply",
    ],
    brochureStatus: "placeholder",
    faqs: [
      {
        q: "Can PFP supply complete MTO packages including valves, flanges and exotic alloys?",
        a: "Yes. PFP consolidates pipe, butt-weld/forged fittings, flanges, stud bolts, couplings and manual or actuated valves under a single ISO 9001:2015 / Pipebase quality dossier.",
      },
      {
        q: "What material traceability documentation is supplied?",
        a: "Every order is managed through Pipebase with full heat-number traceability, EN 10204 3.1/3.2 Mill Test Reports, PMI verification and third-party witness inspection coordination where specified.",
      },
    ],
  },
  {
    slug: "linepipe-coating",
    href: "/products/linepipe-coating",
    shortTitle: "Linepipe & Coating",
    title: "Linepipe & Coating Solutions",
    tagline: "Onshore & offshore API 5L / DNV linepipe with FBE, 3LPE, CWC & IFJC robot",
    sectors: ["energy", "mining"],
    heroImage: "/LINEPIPE.JPG",
    cardImage: "/LINEPIPE.JPG",
    keySpecs: {
      sizes: '2" – 48" (IFJC 8"–56")',
      pressure: "API 5L / DNV-ST-F101",
      temperature: "Custom coating systems",
      standards: "API 5L, DNV-ST-F101, ISO 21809",
    },
    summary:
      "End-to-end linepipe supply in seamless, LSAW and HFW construction with FBE, 3LPE/3LPP, concrete weight coating, internal primed FBE, hot-induction bends and robotic internal field joint coating.",
    datasheetRows: [
      { parameter: "Manufacturing", specification: "Seamless, LSAW & HFW in carbon steel, stainless & alloy grades" },
      { parameter: "Diameter Range", specification: '2" – 48" standard, heavy wall and project-specific schedules' },
      { parameter: "External Coatings", specification: "FBE, Dual-Layer FBE, 3LPE, 3LPP, thermal insulation & Concrete Weight Coating (CWC)" },
      { parameter: "Internal Coatings", specification: "Internal Primed FBE (liquid phenolic primer + FBE), liquid epoxy, PU & cement mortar" },
      { parameter: "Field Joint Systems", specification: "Wireless Internal Field Joint Coating (IFJC) Robot for 8\"–56\" pipelines" },
      { parameter: "Ancillary Supply", specification: "Hot-induction bends & sacrificial cathodic protection anodes" },
      { parameter: "Testing & Inspection", specification: "UT, RT, hydrostatic, Charpy, DWTT, CTOD & guided bend testing" },
      { parameter: "Compliance", specification: "API 5L PSL1/PSL2, DNV-ST-F101, ASTM, EN & client project specs" },
    ],
    typicalApplications: [
      "Onshore gas and liquids transmission pipelines",
      "Subsea and offshore trunklines requiring Concrete Weight Coating",
      "Seawater, desalinated water, raw gas and corrosive slurry trunklines",
    ],
    brochureUrl: "/brochures/pfp-energy-sector-brochure.pdf",
    brochureCover: "/brochures/energy-brochure-cover.jpg",
    brochureStatus: "available",
    faqs: [
      {
        q: "Does PFP supply both bare linepipe and fully coated / concrete weight coated pipe?",
        a: "Yes. PFP manages mill supply, external/internal coatings (FBE, 3LPE, 3LPP, primed FBE), concrete weight coating, hot-induction bending and integrated delivery direct to laydown yards.",
      },
      {
        q: "How does the Internal Field Joint Coating (IFJC) robot work?",
        a: "The wireless IFJC robot travels internally through 8\" to 56\" pipelines to blast, prime, coat and video-inspect girth weld locations with onboard quality recording.",
      },
    ],
  },
  {
    slug: "reinforced-thermoplastic",
    href: "/products/reinforced-thermoplastic",
    shortTitle: "Reinforced Thermoplastic Pipe",
    title: "Reinforced Thermoplastic Pipe (RTP)",
    tagline: "Spoolable, corrosion-free composite pipelines up to 110 °C+ & 30 MPa",
    sectors: ["energy", "mining", "chemical"],
    heroImage: "/product-rtp.png",
    cardImage: "/REINFORCED_THERMOPLASTIC.png",
    keySpecs: {
      sizes: "DN50 – DN300",
      pressure: "Up to 30 MPa",
      temperature: "Up to 110 °C+",
      standards: "API 15S, ISO 14692, AS/NZS",
    },
    summary:
      "Spoolable multi-layer composite piping (steel wire, aramid or fibreglass reinforced) that eliminates internal corrosion, cuts installation time by up to 70%, and removes field welding.",
    datasheetRows: [
      { parameter: "Diameter Range", specification: "DN50 – DN300 (2\" – 12\") continuous spoolable coils" },
      { parameter: "Design Pressure", specification: "High-pressure ratings up to 30 MPa depending on reinforcement & bore" },
      { parameter: "Operating Temperature", specification: "Standard PE up to 65 °C; PE-RT / PEX / PVDF liners up to 110 °C+" },
      { parameter: "Reinforcement Layers", specification: "High-tensile steel wire/tape, aramid fibre (Kevlar) or fibreglass composite" },
      { parameter: "End Connectors", specification: "Swaged flanged, welded, threaded & clamp connectors (zero field welding)" },
      { parameter: "Manufacturing Track Record", specification: "15,000+ km global manufacturing & field deployment experience" },
      { parameter: "Corrosion Resistance", specification: "Immune to H₂S, CO₂, produced water, brine and aggressive soils" },
      { parameter: "Installation", specification: "Continuous coil deployment — minimal joints, rapid trenching or surface lay" },
    ],
    typicalApplications: [
      "Oil & gas gathering lines, flowlines and produced water injection",
      "Mine dewatering, saline water transfer and remote borefields",
      "Corrosive brine and chemical transfer lines where steel fails prematurely",
    ],
    brochureUrl: "/brochures/pfp-energy-sector-brochure.pdf",
    brochureCover: "/brochures/energy-brochure-cover.jpg",
    brochureStatus: "available",
    faqs: [
      {
        q: "When should an engineer choose RTP over carbon steel or HDPE?",
        a: "Choose RTP when you need steel-grade pressure containment (above standard HDPE limits) combined with total immunity to internal/external corrosion and rapid coil-based installation without field welding.",
      },
      {
        q: "How are RTP spools connected to existing steel pipework?",
        a: "PFP supplies factory-engineered mechanical swaged connectors in flanged (ANSI 150–1500), weld-neck, threaded and clamp configurations for seamless tie-in.",
      },
    ],
  },
  {
    slug: "composite-lined",
    href: "/products/composite-lined",
    shortTitle: "PTFE & Fluoropolymer Lined",
    title: "PTFE Lined Piping Systems",
    tagline: "ASTM F1545-15A steel piping lined with PTFE, PFA, PVDF, ETFE, PP & HDPE",
    sectors: ["chemical", "mining"],
    heroImage: "/product-ptfe.jpg",
    cardImage: "/COMPOSITE_LINED_STEEL.jpg",
    keySpecs: {
      sizes: "25NB – 600NB",
      pressure: "ANSI Class 150 / 300",
      temperature: "-60 °C to +200 °C",
      standards: "ASTM F1545-15A, 15 kV Spark",
    },
    summary:
      "Steel-armoured fluoropolymer and thermoplastic lined pipe, spools, fittings and valves engineered for concentrated acids, caustics, solvents and high-purity chemical service.",
    datasheetRows: [
      { parameter: "Liner Options", specification: "PTFE, PFA, PVDF, ETFE, PP & HDPE" },
      { parameter: "Size Range", specification: "25NB – 600NB (PTFE/HDPE); 25NB – 300NB (PFA, PVDF, PP, ETFE)" },
      { parameter: "Pressure Class", specification: "ANSI Class 150 & Class 300 flanged spools and fittings" },
      { parameter: "Temperature Envelope", specification: "PTFE/PFA up to +200 °C · ETFE +150 °C · PVDF +135 °C · PP +100 °C · HDPE +80 °C" },
      { parameter: "Type Testing", specification: "ASTM F1545-15A type tested for vacuum, thermal cycling and permeation" },
      { parameter: "QA Testing", specification: "Hydrostatic pressure test & 100% electrostatic spark test at 15 kV" },
      { parameter: "Custom Spooling", specification: "Full isometric drawing interpretation and bespoke pre-flanged fabrication" },
      { parameter: "Fittings & Valves", specification: "Elbows, tees, reducers, spacers, sight glasses and lined ball/plug/diaphragm valves" },
    ],
    typicalApplications: [
      "Sulphuric, hydrochloric, nitric and hydrofluoric acid circuits",
      "Rare earths, lithium, nickel and alumina hydrometallurgical circuits",
      "Chlor-alkali, solvent transfer and high-purity chemical plants",
    ],
    brochureUrl: "/brochures/pfp-mining-process-industries-brochure.pdf",
    brochureCover: "/brochures/mining-brochure-cover.jpg",
    brochureStatus: "available",
    faqs: [
      {
        q: "How do I choose between PTFE, PFA, PVDF and ETFE linings?",
        a: "PTFE and PFA cover nearly the entire pH spectrum up to 200 °C; ETFE adds higher mechanical and abrasion resistance up to 150 °C; PVDF excels in abrasive or high-purity chemical slurries up to 135 °C. Use our Tools selector to match your exact media.",
      },
      {
        q: "Can PFP fabricate lined spools directly from our isometric drawings?",
        a: "Yes. Send your isometrics or MTO via the RFQ Workbench — PFP interprets complex isometrics and delivers ready-to-bolt flanged spools tested to 15 kV spark and hydrostatic standards.",
      },
    ],
  },
  {
    slug: "pfp-rx-abrasion",
    href: "/products/pfp-rx-abrasion",
    shortTitle: "PFP-RX Wear Resistant",
    title: "PFP-RX Wear Resistant Piping",
    tagline: "Up to 10× service life vs carbon steel for slurry, tailings & mineral transport",
    sectors: ["mining", "chemical"],
    heroImage: "/product-abrasion.jpg",
    cardImage: "/pfprx-about.jpg",
    keySpecs: {
      sizes: "DN50 – DN900",
      pressure: "0.8 – 15 MPa+",
      temperature: "Slurry & Tailings Duty",
      standards: "Ring Rope Tested POE",
    },
    summary:
      "Structured family of PFP-RX POE wear-resistant piping — spanning lined steel, RTP wear-lined, and co-extruded PE — proven in Ring Rope abrasion tests to dramatically outperform X65 steel, rubber, HDPE and UHMWPE.",
    datasheetRows: [
      { parameter: "Product Family", specification: "PFP-RX Lined Steel · PFP-RX Wear-Lined RTP · PFP-RX Co-Extruded PE" },
      { parameter: "Size Range", specification: "DN50 – DN900 (varies by sub-system: Co-Ex DN90–DN630)" },
      { parameter: "Pressure Classes", specification: "Low-to-medium (0.8–1.6 MPa Co-Ex) through high-pressure lined steel & RTP" },
      { parameter: "Wear Performance", specification: "Up to 10× service life vs carbon steel; lowest wear loss in Ring Rope slurry testing" },
      { parameter: "Wear Liner Chemistry", specification: "Proprietary PFP-RX POE (Polyolefin Elastomer) engineered for sliding & impingement wear" },
      { parameter: "Lengths & Joints", specification: "12m spools up to 500m continuous coils; flanged, welded, clamp & threaded ends" },
      { parameter: "Target Media", specification: "Iron ore tailings, magnetite/concentrate slurries, fly ash, mineral sands, mine backfill" },
      { parameter: "Brochure", specification: "Dedicated PFP-RX Wear Resistant Piping technical brochure available" },
    ],
    typicalApplications: [
      "Coarse iron ore tailings and concentrate slurry pipelines",
      "Mineral sands, gold, copper, lithium and nickel processing circuits",
      "High-wear plant hydro-transport and paste backfill lines",
    ],
    brochureUrl: "/brochures/pfp-rx-wear-resistant-piping.pdf",
    brochureCover: "/brochures/rx-brochure-cover.jpg",
    brochureStatus: "available",
    faqs: [
      {
        q: "How much longer does PFP-RX last compared to X65 steel, rubber or UHMWPE?",
        a: "In Ring Rope Abrasion testing on coarse iron concentrate slurry, PFP-RX POE recorded 0.23 mm wear loss versus 0.45 mm for UHMWPE, 0.83 mm for HDPE, 0.85 mm for X65 steel and 1.90 mm for rubber — delivering multi-fold service life extension.",
      },
      {
        q: "Which PFP-RX variant fits high-pressure vs overland tailings lines?",
        a: "Use PFP-RX Lined Steel for high-pressure plant and pump discharge lines, PFP-RX Wear-Lined RTP for high-pressure spoolable overland runs, and PFP-RX Co-Extruded PE for 0.8–1.6 MPa flexible continuous lines.",
      },
    ],
  },
  {
    slug: "bi-metal",
    href: "/products/bi-metal",
    shortTitle: "Bi-Metal & CRA Clad",
    title: "Bi-Metal Piping Solutions",
    tagline: "Metallurgically bonded, weld overlay & mechanically lined CRA pipe for sour service",
    sectors: ["energy", "chemical"],
    heroImage: "/product-bimetal.jpg",
    cardImage: "/CRA_CLAD_PIPE___COMPONENTS.jpg",
    keySpecs: {
      sizes: '2" – 48"+',
      pressure: "High-Pressure Sour / Subsea",
      temperature: "Extreme Corrosive Duty",
      standards: "API 5LD, DNV-ST-F101, NACE",
    },
    summary:
      "Corrosion-Resistant Alloy (CRA) clad and mechanically lined pipe combining carbon-steel structural strength with Alloy 625, 825, 316L or 2205 internal corrosion barriers at a fraction of solid-exotic cost.",
    datasheetRows: [
      { parameter: "Cladding Processes", specification: "Hot Roll Bonded (HRB), Weld Overlay (WOL) & Explosion-Bonded Clad; Mechanically Lined Pipe (MLP)" },
      { parameter: "Backing Steel", specification: "API 5L X52–X70, ASTM A106/A333, project-specific high-strength carbon steel" },
      { parameter: "CRA Liner Alloys", specification: "Alloy 625 (UNS N06625), Alloy 825 (UNS N08825), 316L, 904L, Duplex 2205, Hastelloy" },
      { parameter: "Components", specification: "Clad pipe, induction bends, fittings, flanges, headers & valve bodies" },
      { parameter: "Standards", specification: "API 5LD, DNV-ST-F101, NACE MR0175 / ISO 15156, ASME B31.3/B31.8" },
      { parameter: "Testing & QA", specification: "100% UT bond integrity, shear strength, corrosion testing (ASTM G48/A262) & EN 10204 3.2" },
    ],
    typicalApplications: [
      "Sour gas (H₂S / CO₂) subsea flowlines, risers and manifolds",
      "FPSO topsides headers and offshore wellhead tiebacks",
      "High-pressure refinery and petrochemical corrosion-critical circuits",
    ],
    brochureUrl: "/brochures/pfp-energy-sector-brochure.pdf",
    brochureCover: "/brochures/energy-brochure-cover.jpg",
    brochureStatus: "available",
    faqs: [
      {
        q: "What is the difference between metallurgically bonded clad pipe and mechanically lined pipe (MLP)?",
        a: "Metallurgically bonded (HRB, WOL, explosion-bonded) clad pipe creates an atomic bond ideal for high-temperature, reeling, sour subsea or cyclic pressure duty; MLP uses a hydraulic expansion fit offering major cost savings for straight-run and mild-bending corrosive pipelines.",
      },
    ],
  },
  {
    slug: "heat-exchangers",
    href: "/products/heat-exchangers",
    shortTitle: "Heat Exchangers & Parts",
    title: "Heat Exchangers, Parts & Fabrication",
    tagline: "Custom shell & tube exchangers, replacement bundles, tubesheets & exotic tubing",
    sectors: ["energy", "mining", "chemical"],
    heroImage: "/product-heat-exchanger.jpg",
    cardImage: "/hx-fabrication.jpg",
    keySpecs: {
      sizes: "Custom Engineered Units",
      pressure: "ASME VIII / TEMA R, C, B",
      temperature: "Cryogenic to High-Temp",
      standards: "ASME VIII Div.1/2, TEMA, AS1210",
    },
    summary:
      "Complete shell-and-tube heat exchangers, like-for-like replacement tube bundles, CNC-drilled tubesheets, finned/U-bend tubing and plate forgings in stainless, duplex, titanium, Hastelloy and Inconel.",
    datasheetRows: [
      { parameter: "Deliverables", specification: "Complete Shell & Tube Units, Replacement Tube Bundles, Tubesheets, Tubing & Plate Forgings" },
      { parameter: "Materials", specification: "Carbon Steel, 304/316L, Duplex/Super Duplex, Titanium, Hastelloy, Inconel, CuNi" },
      { parameter: "Tubing Types", specification: "Seamless, welded, U-bend, finned and enhanced heat-transfer tubes" },
      { parameter: "Design Codes", specification: "ASME Section VIII Div. 1 & 2, TEMA Class R/C/B, AS 1210, API 660" },
      { parameter: "QA & Certification", specification: "Full MDR, hydro/helium leak testing, PMI, RT/UT weld inspection & Pipebase tracking" },
    ],
    typicalApplications: [
      "LNG liquefaction, gas plant cooling and refinery process heat recovery",
      "Acid coolers and autoclave heat recovery in mineral processing",
      "Shutdown replacement tube bundles and tubesheet upgrades",
    ],
    brochureStatus: "placeholder",
    faqs: [
      {
        q: "Can PFP supply direct drop-in replacement tube bundles for shutdowns?",
        a: "Yes. PFP supplies replacement tube bundles, CNC-machined tubesheets and exotic alloy tubing manufactured to original TEMA/ASME drawings with full MDR certification.",
      },
    ],
  },
  {
    slug: "specialty-fabrication",
    href: "/products/specialty-fabrication",
    shortTitle: "Specialty Fabrication",
    title: "Specialty Fabrication & Forged Items",
    tagline: "Equalateral tees, wye pieces, buckle arrestors, subsea structures & modular spools",
    sectors: ["energy", "mining", "chemical"],
    heroImage: "/SPECIALTY_FABRICATION.jpg",
    cardImage: "/SPECIALTY_FABRICATION.jpg",
    keySpecs: {
      sizes: "Bespoke / Heavy Wall",
      pressure: "Project-Specific / Subsea",
      temperature: "Full Alloy Envelope",
      standards: "ASME, API, DNV, AS/NZS",
    },
    summary:
      "Custom-engineered forged items, barred/equalateral tees, wye pieces, buckle arrestors, pressure vessels, modular pipe spools and subsea structural packages manufactured to project codes.",
    datasheetRows: [
      { parameter: "Forged & Specialty Items", specification: "Equalateral tees, barred tees, wye pieces, buckle arrestors, swivel flanges, anchor flanges" },
      { parameter: "Fabrication Scope", specification: "Modular pipe spooling, subsea structures, pressure equipment & heavy structural assemblies" },
      { parameter: "Materials", specification: "Carbon steel, low-temp steel, stainless, duplex, super duplex, CRA clad & nickel alloys" },
      { parameter: "Codes & Standards", specification: "ASME B31.3/B31.8, ASME VIII, API, DNV-ST-F101, AWS D1.1, AS/NZS 1554" },
      { parameter: "Documentation", specification: "WPS/PQR, weld maps, NDE reports, dimensional control & Pipebase MDR handover" },
    ],
    typicalApplications: [
      "Subsea manifolds, PLET/PLEM structures and deepwater buckle arrestors",
      "Modular pre-tested process skids and plant piping spools",
      "Bespoke heavy-wall forgings and transition pieces for brownfield tie-ins",
    ],
    brochureStatus: "placeholder",
    faqs: [
      {
        q: "Does PFP manufacture bespoke forgings and subsea components from project drawings?",
        a: "Yes. Submit your drawings or specifications through the RFQ Workbench — PFP manages forging, machining, welding, NDE and full MDR handover via Pipebase.",
      },
    ],
  },
];

export interface IndustryCatalogItem {
  slug: SectorTag;
  title: string;
  href: string;
  image: string;
  alt: string;
  summary: string;
  keySystems: string[];
}

export const INDUSTRY_CATALOG: IndustryCatalogItem[] = [
  {
    slug: "energy",
    title: "Energy Sector",
    href: "/industries/energy",
    image: "/ENERGY_ICHTHYS_2.jpg",
    alt: "Offshore LNG and energy infrastructure",
    summary:
      "LNG trains, offshore platforms, subsea tiebacks, transmission pipelines and emerging hydrogen/CCS packages with full EN 10204 3.2 & NACE compliance.",
    keySystems: ["API 5L & DNV Linepipe", "CRA Bi-Metal Clad", "Exotic Valves & Flanges", "Subsea Fabrication"],
  },
  {
    slug: "mining",
    title: "Mining Sector",
    href: "/industries/mining",
    image: "/MINING_LYNAS_RARE_EARTHS.jpg",
    alt: "Australian mineral processing and mining plant",
    summary:
      "High-wear slurry, tailings, concentrate, borefield dewatering and hydrometallurgical circuits engineered for maximum uptime across Pilbara, Goldfields and QLD operations.",
    keySystems: ["PFP-RX Wear Piping", "Spoolable RTP", "PTFE/PVDF Acid Circuits", "Shutdown Supply"],
  },
  {
    slug: "chemical",
    title: "Chemical Processing",
    href: "/industries/chemical-processing",
    image: "/PROCESSING_QAL_REFINERY.jpg",
    alt: "Industrial alumina and chemical processing refinery",
    summary:
      "ASTM F1545 fluoropolymer-lined systems, high-alloy heat exchangers and corrosion-resistant piping packages for severe acid, caustic and solvent duty.",
    keySystems: ["PTFE / PFA / PVDF Lined", "Hastelloy & Titanium", "Heat Exchangers", "Isometric Spooling"],
  },
];

export interface CaseStudyPlaceholder {
  id: string;
  sector: string;
  title: string;
  challenge: string;
  solution: string;
  metricPlaceholder: string;
  systemSlug: string;
  systemLabel: string;
  isPlaceholder: true;
}

/**
 * STAGING PLACEHOLDERS — Awaiting real verified PFP project details / client approval.
 * Do not ship fabricated project metrics to production; swap these objects with verified data.
 */
export const CASE_STUDY_PLACEHOLDERS: CaseStudyPlaceholder[] = [
  {
    id: "cs-mining-slurry",
    sector: "Mining · Western Australia",
    title: "Iron Ore Tailings & Concentrate Wear-Life Upgrade",
    challenge:
      "[PLACEHOLDER — Confirm real client/site scope: e.g., frequent carbon-steel/rubber slurry pipe washouts causing unplanned mill downtime.]",
    solution:
      "Engineered PFP-RX POE wear-resistant piping package sized for high-solids abrasive slurry duty with modular flanged changeover.",
    metricPlaceholder: "[PLACEHOLDER: e.g. X× Wear-Life Extension · $XXk/yr Saved]",
    systemSlug: "pfp-rx-abrasion",
    systemLabel: "PFP-RX Wear Resistant Piping",
    isPlaceholder: true,
  },
  {
    id: "cs-energy-subsea",
    sector: "Energy · Offshore / LNG",
    title: "Critical Alloy & Coated Linepipe Project Package",
    challenge:
      "[PLACEHOLDER — Confirm real project scope: e.g., multi-mill exotic alloy / CRA clad & coated linepipe delivery under strict schedule and MDR requirements.]",
    solution:
      "Consolidated mill sourcing, coating coordination and end-to-end EN 10204 3.2 traceability managed inside Pipebase QMS.",
    metricPlaceholder: "[PLACEHOLDER: e.g. X,XXX Tonnes · 100% On-Time MDR Handover]",
    systemSlug: "linepipe-coating",
    systemLabel: "Linepipe & Coating Solutions",
    isPlaceholder: true,
  },
  {
    id: "cs-chemical-acid",
    sector: "Chemical & Hydrometallurgy",
    title: "Corrosive Acid Circuit — Custom Fluoropolymer Spooling",
    challenge:
      "[PLACEHOLDER — Confirm real scope: e.g., aggressive high-temperature acid/reagent service requiring zero-leak lined isometric spools.]",
    solution:
      "ASTM F1545-15A PTFE/PFA lined steel spools fabricated directly from plant isometrics with 100% 15 kV spark & hydro testing.",
    metricPlaceholder: "[PLACEHOLDER: e.g. XXX Spools · Zero Field Rework]",
    systemSlug: "composite-lined",
    systemLabel: "PTFE Lined Piping Systems",
    isPlaceholder: true,
  },
];

export function getProductBySlug(slug: string): ProductCatalogItem | undefined {
  return PRODUCT_CATALOG.find((p) => p.slug === slug);
}
