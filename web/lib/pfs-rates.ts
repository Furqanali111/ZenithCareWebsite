/**
 * 2027 Medicare national payment amounts, not adjusted for locality.
 * Computed from CMS Addendum B of the CY 2027 final rule (CMS-1848-F, file updated
 * 8 December 2026) on 15 December 2026: total RVUs x $32.6286 (non-qualifying APM
 * conversion factor). Device codes have no facility RVUs, so facility = non-facility.
 * [code, what it covers, non-facility $, facility $]
 *
 * shortcut: calendar year 2027 only; replace the figures when the site moves to 2028 rates.
 */
export const PFS_CHECKED = "15 December 2026";

export const PFS_2027: readonly {
  program: string;
  rows: readonly (readonly [string, string, number, number])[];
}[] = [
  {
    program: "Chronic Care Management",
    rows: [
      ["99490", "Clinical staff, first 20 minutes", 63.63, 42.42],
      ["99439", "Clinical staff, each additional 20 minutes", 49.6, 29.69],
      ["99487", "Complex CCM, first 60 minutes", 140.63, 76.68],
      ["99489", "Complex CCM, each additional 30 minutes", 76.35, 42.42],
      ["99491", "Billing practitioner, first 30 minutes", 85.49, 63.95],
      ["99437", "Billing practitioner, each additional 30 minutes", 60.04, 42.42],
    ],
  },
  {
    program: "Principal Care Management",
    rows: [
      ["99424", "Physician or QHP, first 30 minutes", 83.86, 63.3],
      ["99425", "Physician or QHP, each additional 30 minutes", 59.71, 43.4],
      ["99426", "Clinical staff, first 30 minutes", 66.56, 42.74],
      ["99427", "Clinical staff, each additional 30 minutes", 53.84, 30.34],
    ],
  },
  {
    program: "Remote Patient Monitoring",
    rows: [
      ["99453", "Device setup and patient education", 17.29, 17.29],
      ["99445", "Device supply, 2 to 15 days of data", 41.11, 41.11],
      ["99454", "Device supply, 16 to 30 days of data", 41.11, 41.11],
      ["99470", "Treatment management, first 10 minutes", 26.43, 13.05],
      ["99457", "Treatment management, first 20 minutes", 51.55, 25.12],
      ["99458", "Treatment management, each additional 20 minutes", 41.11, 25.12],
    ],
  },
  {
    program: "Remote Therapeutic Monitoring",
    rows: [
      ["98975", "Setup and patient education", 17.29, 17.29],
      ["98984", "Respiratory device supply, 2 to 15 days", 41.11, 41.11],
      ["98976", "Respiratory device supply, 16 to 30 days", 41.11, 41.11],
      ["98985", "Musculoskeletal device supply, 2 to 15 days", 40.79, 40.79],
      ["98977", "Musculoskeletal device supply, 16 to 30 days", 40.79, 40.79],
      ["98979", "Treatment management, first 10 minutes", 34.26, 12.07],
      ["98980", "Treatment management, first 20 minutes", 55.47, 25.12],
      ["98981", "Treatment management, each additional 20 minutes", 42.42, 24.8],
    ],
  },
  {
    program: "Transitional Care Management",
    rows: [
      ["99495", "Moderate complexity, visit within 14 days", 212.41, 117.79],
      ["99496", "High complexity, visit within 7 days", 289.42, 160.86],
    ],
  },
];
