/* ── ASME B36.10M / B36.19M Pipe Schedule Reference Data ── */
export const SCHEDULES = [
  "5S", "10S", "10", "20", "30", "STD", "40", "60", "XS", "80", "100", "120", "140", "160", "XXS",
] as const;

export type ScheduleKey = (typeof SCHEDULES)[number];

export interface ScheduleRow {
  nps: string;
  dn: number;
  od: number;
  wt: Partial<Record<ScheduleKey, number>>;
}

export const PIPE_DATA: ScheduleRow[] = [
  { nps: '1/8"',  dn: 6,    od: 10.29,  wt: { "10S": 1.24, "10": 1.24, STD: 1.73, "40": 1.73, XS: 2.41, "80": 2.41 } },
  { nps: '1/4"',  dn: 8,    od: 13.72,  wt: { "10S": 1.65, "10": 1.65, STD: 2.24, "40": 2.24, XS: 3.02, "80": 3.02 } },
  { nps: '3/8"',  dn: 10,   od: 17.15,  wt: { "10S": 1.65, "10": 1.65, STD: 2.31, "40": 2.31, XS: 3.20, "80": 3.20 } },
  { nps: '1/2"',  dn: 15,   od: 21.34,  wt: { "5S": 1.65, "10S": 2.11, "10": 2.11, STD: 2.77, "40": 2.77, XS: 3.73, "80": 3.73, "160": 4.78, XXS: 7.47 } },
  { nps: '3/4"',  dn: 20,   od: 26.67,  wt: { "5S": 1.65, "10S": 2.11, "10": 2.11, STD: 2.87, "40": 2.87, XS: 3.91, "80": 3.91, "160": 5.56, XXS: 7.82 } },
  { nps: '1"',    dn: 25,   od: 33.40,  wt: { "5S": 1.65, "10S": 2.77, "10": 2.77, STD: 3.38, "40": 3.38, XS: 4.55, "80": 4.55, "160": 6.35, XXS: 9.09 } },
  { nps: '1¼"',   dn: 32,   od: 42.16,  wt: { "5S": 1.65, "10S": 2.77, "10": 2.77, STD: 3.56, "40": 3.56, XS: 4.85, "80": 4.85, "160": 6.35, XXS: 9.70 } },
  { nps: '1½"',   dn: 40,   od: 48.26,  wt: { "5S": 1.65, "10S": 2.77, "10": 2.77, STD: 3.68, "40": 3.68, XS: 5.08, "80": 5.08, "160": 7.14, XXS: 10.15 } },
  { nps: '2"',    dn: 50,   od: 60.33,  wt: { "5S": 1.65, "10S": 2.77, "10": 2.77, STD: 3.91, "40": 3.91, XS: 5.54, "80": 5.54, "160": 8.74, XXS: 11.07 } },
  { nps: '2½"',   dn: 65,   od: 73.03,  wt: { "5S": 2.11, "10S": 3.05, "10": 3.05, STD: 5.16, "40": 5.16, XS: 7.01, "80": 7.01, "160": 9.53, XXS: 14.02 } },
  { nps: '3"',    dn: 80,   od: 88.90,  wt: { "5S": 2.11, "10S": 3.05, "10": 3.05, STD: 5.49, "40": 5.49, XS: 7.62, "80": 7.62, "160": 11.13, XXS: 15.24 } },
  { nps: '3½"',   dn: 90,   od: 101.60, wt: { "5S": 2.11, "10S": 3.05, "10": 3.05, STD: 5.74, "40": 5.74, XS: 8.08, "80": 8.08 } },
  { nps: '4"',    dn: 100,  od: 114.30, wt: { "5S": 2.11, "10S": 3.05, "10": 3.05, STD: 6.02, "40": 6.02, "60": 7.14, XS: 8.56, "80": 8.56, "100": 11.13, "120": 13.49, "160": 17.12, XXS: 17.12 } },
  { nps: '5"',    dn: 125,  od: 141.30, wt: { "5S": 2.77, "10S": 3.40, "10": 3.40, STD: 6.55, "40": 6.55, "60": 9.53, XS: 9.53, "80": 12.70, "100": 15.88, "120": 19.05, "160": 22.23, XXS: 22.23 } },
  { nps: '6"',    dn: 150,  od: 168.28, wt: { "5S": 2.77, "10S": 3.40, "10": 3.40, STD: 7.11, "40": 7.11, "60": 10.97, XS: 10.97, "80": 14.27, "100": 18.26, "120": 21.95, "160": 28.58, XXS: 28.58 } },
  { nps: '8"',    dn: 200,  od: 219.08, wt: { "5S": 2.77, "10S": 3.76, "10": 3.76, "20": 6.35, "30": 7.04, STD: 8.18, "40": 8.18, "60": 12.70, XS: 12.70, "80": 15.09, "100": 18.26, "120": 23.01, "140": 25.40, "160": 28.58, XXS: 22.23 } },
  { nps: '10"',   dn: 250,  od: 273.05, wt: { "5S": 3.40, "10S": 4.19, "10": 4.19, "20": 6.35, "30": 7.80, STD: 9.27, "40": 9.27, "60": 12.70, XS: 12.70, "80": 18.26, "100": 21.44, "120": 25.40, "140": 28.58, "160": 33.32, XXS: 25.40 } },
  { nps: '12"',   dn: 300,  od: 323.85, wt: { "5S": 3.96, "10S": 4.57, "10": 4.57, "20": 6.35, "30": 8.38, STD: 9.53, "40": 10.31, "60": 14.27, XS: 12.70, "80": 21.44, "100": 25.40, "120": 28.58, "140": 33.32, "160": 38.10, XXS: 25.40 } },
  { nps: '14"',   dn: 350,  od: 355.60, wt: { "5S": 3.96, "10S": 4.78, "10": 6.35, "20": 7.92, "30": 9.53, STD: 9.53, "40": 11.13, "60": 15.09, XS: 12.70, "80": 19.05, "100": 23.83, "120": 27.79, "140": 31.75, "160": 35.71 } },
  { nps: '16"',   dn: 400,  od: 406.40, wt: { "5S": 4.19, "10S": 4.78, "10": 6.35, "20": 7.92, "30": 9.53, STD: 9.53, "40": 12.70, "60": 16.66, XS: 12.70, "80": 21.44, "100": 26.19, "120": 30.96, "140": 36.53, "160": 40.49 } },
  { nps: '18"',   dn: 450,  od: 457.20, wt: { "5S": 4.19, "10S": 4.78, "10": 6.35, "20": 7.92, "30": 11.13, "40": 14.27, "60": 19.05, XS: 12.70, "80": 23.83, "100": 29.36, "120": 34.93, "140": 39.67, "160": 45.24 } },
  { nps: '20"',   dn: 500,  od: 508.00, wt: { "5S": 4.78, "10S": 5.54, "10": 6.35, "20": 9.53, STD: 9.53, "30": 12.70, "40": 15.09, "60": 20.62, XS: 12.70, "80": 26.19, "100": 32.54, "120": 38.10, "140": 44.45, "160": 50.01 } },
  { nps: '24"',   dn: 600,  od: 609.60, wt: { "5S": 5.54, "10S": 6.35, "10": 6.35, "20": 9.53, STD: 9.53, "30": 14.27, "40": 17.48, "60": 24.61, XS: 12.70, "80": 30.96, "100": 38.89, "120": 46.02, "140": 52.37, "160": 59.54 } },
  { nps: '30"',   dn: 750,  od: 762.00, wt: { "5S": 6.35, "10S": 7.92, "10": 7.92, STD: 9.53, "20": 12.70, "30": 15.88, XS: 12.70 } },
  { nps: '36"',   dn: 900,  od: 914.40, wt: { "5S": 7.92, "10S": 7.92, "10": 9.53, STD: 9.53, "20": 12.70, "30": 16.66, "40": 19.05, XS: 12.70 } },
  { nps: '42"',   dn: 1050, od: 1066.80, wt: { STD: 9.53, "20": 12.70, "30": 16.66, XS: 12.70 } },
  { nps: '48"',   dn: 1200, od: 1219.20, wt: { STD: 9.53, "20": 12.70, "30": 16.66, XS: 12.70 } },
];

export const COMMON_NPS_QUICK = [
  { label: '1"', od: 33.40 },
  { label: '1.5"', od: 48.26 },
  { label: '2"', od: 60.33 },
  { label: '3"', od: 88.90 },
  { label: '4"', od: 114.30 },
  { label: '6"', od: 168.28 },
  { label: '8"', od: 219.08 },
  { label: '10"', od: 273.05 },
  { label: '12"', od: 323.85 },
  { label: '14"', od: 355.60 },
  { label: '16"', od: 406.40 },
  { label: '18"', od: 457.20 },
  { label: '20"', od: 508.00 },
  { label: '24"', od: 609.60 },
  { label: '30"', od: 762.00 },
  { label: '36"', od: 914.40 },
  { label: '42"', od: 1066.80 },
  { label: '48"', od: 1219.20 },
];

export interface AlloyGrade {
  id: string;
  name: string;
  spec: string;
  densityKgM3: number;
  /** Indicative ambient allowable stress S (MPa) per ASME B31.3 for preliminary Barlow check */
  allowableStressMpa: number;
  maxTempC: number;
  note: string;
}

export const ALLOY_GRADES: AlloyGrade[] = [
  { id: "cs-a106b", name: "Carbon Steel (A106 Gr.B)", spec: "ASTM A106 Gr.B", densityKgM3: 7850, allowableStressMpa: 138, maxTempC: 425, note: "Standard process & utility piping" },
  { id: "cs-x65", name: "API 5L X65 Linepipe", spec: "API 5L PSL2 X65", densityKgM3: 7850, allowableStressMpa: 322, maxTempC: 200, note: "High-strength transmission linepipe (0.72 SMYS)" },
  { id: "ss-316l", name: "Stainless Steel 316L", spec: "ASTM A312 TP316L", densityKgM3: 7980, allowableStressMpa: 115, maxTempC: 816, note: "General corrosion & chemical process duty" },
  { id: "dup-2205", name: "Duplex 2205", spec: "UNS S31803 / S32205", densityKgM3: 7805, allowableStressMpa: 207, maxTempC: 300, note: "2× strength vs 316L, high chloride resistance" },
  { id: "sdup-2507", name: "Super Duplex 2507", spec: "UNS S32750", densityKgM3: 7800, allowableStressMpa: 266, maxTempC: 250, note: "Offshore seawater, subsea & high-chloride duty" },
  { id: "inc-625", name: "Inconel 625", spec: "UNS N06625", densityKgM3: 8440, allowableStressMpa: 276, maxTempC: 980, note: "Sour gas, subsea CRA & extreme temperature" },
  { id: "hast-c276", name: "Hastelloy C-276", spec: "UNS N10276", densityKgM3: 8890, allowableStressMpa: 230, maxTempC: 675, note: "Severe oxidising/reducing acid environments" },
  { id: "ti-gr2", name: "Titanium Grade 2", spec: "ASTM B338 / B861 Gr.2", densityKgM3: 4510, allowableStressMpa: 115, maxTempC: 315, note: "Ultra-lightweight seawater & wet chlorine duty" },
];

/**
 * Exact pipe mass per metre (kg/m) for any alloy density (kg/m³):
 * M = π * (OD - t) * t * ρ / 1,000,000
 * For carbon steel (7850 kg/m³), π * 7850 / 1e6 = 0.0246615 (matches ASME 0.02466).
 */
export function calcPipeMassPerM(odMm: number, wtMm: number, densityKgM3 = 7850): number {
  const factor = (Math.PI * densityKgM3) / 1_000_000;
  return Math.round((odMm - wtMm) * wtMm * factor * 100) / 100;
}

/**
 * Internal fluid volume per metre (L/m) for bore ID = OD - 2*t
 */
export function calcInternalVolumeLPerM(odMm: number, wtMm: number): number {
  const idMm = Math.max(odMm - 2 * wtMm, 0);
  const areaMm2 = (Math.PI / 4) * idMm * idMm;
  // 1 L/m = 1000 mm² cross section
  return Math.round((areaMm2 / 1000) * 100) / 100;
}

/**
 * Preliminary Barlow internal design pressure (MPa): P = (2 * S * E * t_net) / D
 * Applies standard 12.5% mill wall tolerance (0.875 * t) and weld joint factor E (default 1.0 seamless).
 */
export function calcBarlowPressureMpa(odMm: number, wtMm: number, allowableStressMpa: number, jointFactor = 1.0): number {
  const tEff = wtMm * 0.875;
  const p = (2 * allowableStressMpa * jointFactor * tEff) / odMm;
  return Math.round(p * 100) / 100;
}

/* ── PFP-RX Ring Rope Abrasion Lab Test Ratios (from PFP test data) ── */
export interface WearBenchmark {
  id: "tailings" | "concentrate";
  label: string;
  testDesc: string;
  /** End-of-test wear loss (mm) from PFP Ring Rope Abrasion Test curves */
  endWearMm: {
    "PFP-RX POE": number;
    UHMWPE: number;
    HDPE: number;
    "X65 Steel": number;
    "PU / Rubber": number;
  };
  baselineComparisonNote: string;
}

export const WEAR_BENCHMARKS: WearBenchmark[] = [
  {
    id: "tailings",
    label: "Coarse Iron Tailings Slurry",
    testDesc: "Ring Rope Abrasion Test at 400 hrs — coarse-grain iron tailings slurry",
    endWearMm: {
      "PFP-RX POE": 0.18,
      "PU / Rubber": 0.22,
      UHMWPE: 0.43,
      HDPE: 0.57,
      "X65 Steel": 1.0,
    },
    baselineComparisonNote: "PFP-RX POE recorded 5.5× lower wear loss than X65 carbon steel and 3.1× lower than HDPE.",
  },
  {
    id: "concentrate",
    label: "Coarse Iron Concentrate Slurry",
    testDesc: "Ring Rope Abrasion Test at 450 hrs — coarse-grain iron concentrate slurry",
    endWearMm: {
      "PFP-RX POE": 0.23,
      UHMWPE: 0.45,
      HDPE: 0.83,
      "X65 Steel": 0.85,
      "PU / Rubber": 1.9,
    },
    baselineComparisonNote: "PFP-RX POE recorded 8.2× lower wear loss than rubber and 3.7× lower than X65 steel.",
  },
];

/* ── Fluoropolymer & Thermoplastic Lining Compatibility Data ── */
export type MediaCategory =
  | "strong-acids"
  | "caustics"
  | "solvents"
  | "abrasive-slurry"
  | "high-purity"
  | "seawater-brine";

export interface LinerOption {
  code: string;
  fullName: string;
  sizeRange: string;
  pressureClass: string;
  minTempC: number;
  maxTempC: number;
  chemRating: "Excellent" | "Very Good" | "Good";
  abrasionRating: "Excellent" | "Very Good" | "Good";
  compat: Record<MediaCategory, "Recommended" | "Suitable" | "Caution">;
  summary: string;
}

export const LINER_MATRIX: LinerOption[] = [
  {
    code: "PTFE",
    fullName: "Polytetrafluoroethylene",
    sizeRange: "25NB – 600NB",
    pressureClass: "CLASS 150 / 300",
    minTempC: -50,
    maxTempC: 200,
    chemRating: "Excellent",
    abrasionRating: "Good",
    compat: {
      "strong-acids": "Recommended",
      caustics: "Recommended",
      solvents: "Recommended",
      "abrasive-slurry": "Suitable",
      "high-purity": "Recommended",
      "seawater-brine": "Recommended",
    },
    summary: "Universal chemical resistance across almost the entire pH range up to 200 °C.",
  },
  {
    code: "PFA",
    fullName: "Perfluoroalkoxy Alkane",
    sizeRange: "25NB – 300NB",
    pressureClass: "CLASS 150 / 300",
    minTempC: -50,
    maxTempC: 200,
    chemRating: "Excellent",
    abrasionRating: "Good",
    compat: {
      "strong-acids": "Recommended",
      caustics: "Recommended",
      solvents: "Recommended",
      "abrasive-slurry": "Suitable",
      "high-purity": "Recommended",
      "seawater-brine": "Recommended",
    },
    summary: "PTFE-grade chemical immunity with superior melt-weldability, lower permeation and ultra-smooth bore for high purity.",
  },
  {
    code: "ETFE",
    fullName: "Ethylene Tetrafluoroethylene",
    sizeRange: "25NB – 300NB",
    pressureClass: "CLASS 150 / 300",
    minTempC: -50,
    maxTempC: 150,
    chemRating: "Excellent",
    abrasionRating: "Very Good",
    compat: {
      "strong-acids": "Recommended",
      caustics: "Recommended",
      solvents: "Suitable",
      "abrasive-slurry": "Recommended",
      "high-purity": "Suitable",
      "seawater-brine": "Recommended",
    },
    summary: "High mechanical toughness and abrasion resistance combined with broad fluoropolymer chemical immunity up to 150 °C.",
  },
  {
    code: "PVDF",
    fullName: "Polyvinylidene Fluoride",
    sizeRange: "25NB – 300NB",
    pressureClass: "CLASS 150 / 300",
    minTempC: -40,
    maxTempC: 135,
    chemRating: "Very Good",
    abrasionRating: "Very Good",
    compat: {
      "strong-acids": "Recommended",
      caustics: "Caution",
      solvents: "Suitable",
      "abrasive-slurry": "Recommended",
      "high-purity": "Recommended",
      "seawater-brine": "Recommended",
    },
    summary: "High mechanical strength and abrasion resistance; widely used in wet chlorine, acid slurries and high-purity lines.",
  },
  {
    code: "PP",
    fullName: "Polypropylene",
    sizeRange: "25NB – 300NB",
    pressureClass: "CLASS 150 / 300",
    minTempC: -60,
    maxTempC: 100,
    chemRating: "Good",
    abrasionRating: "Good",
    compat: {
      "strong-acids": "Suitable",
      caustics: "Recommended",
      solvents: "Caution",
      "abrasive-slurry": "Suitable",
      "high-purity": "Suitable",
      "seawater-brine": "Recommended",
    },
    summary: "Cost-effective corrosion barrier for dilute acids, alkalis and brine up to 100 °C.",
  },
  {
    code: "HDPE",
    fullName: "High-Density Polyethylene",
    sizeRange: "25NB – 600NB",
    pressureClass: "CLASS 150",
    minTempC: -50,
    maxTempC: 80,
    chemRating: "Good",
    abrasionRating: "Excellent",
    compat: {
      "strong-acids": "Suitable",
      caustics: "Recommended",
      solvents: "Caution",
      "abrasive-slurry": "Recommended",
      "high-purity": "Suitable",
      "seawater-brine": "Recommended",
    },
    summary: "High impact and abrasion resistance for steel-supported slurry, mining and water treatment systems up to 80 °C.",
  },
];
