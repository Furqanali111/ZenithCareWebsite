/**
 * 2026 Medicare national payment amounts, not adjusted for locality.
 * Computed from the CMS "Indicators for 2026" dataset (pfs.data.cms.gov) on
 * 30 November 2026: total RVUs x $33.4009 (non-qualifying APM conversion factor).
 * [code, what it covers, non-facility $, facility $]
 *
 * shortcut: calendar year 2026 only; replace the figures when the site moves to 2027 rates.
 */
export const PFS_CHECKED = "30 November 2026";

export const PFS_2026: readonly {
  program: string;
  rows: readonly (readonly [string, string, number, number])[];
}[] = [
  {
    program: "Chronic Care Management",
    rows: [
      ["99490", "Clinical staff, first 20 minutes", 66.13, 43.76],
      ["99439", "Clinical staff, each additional 20 minutes", 50.44, 30.73],
      ["99487", "Complex CCM, first 60 minutes", 144.29, 79.16],
      ["99489", "Complex CCM, each additional 30 minutes", 78.16, 43.76],
      ["99491", "Billing practitioner, first 30 minutes", 89.18, 65.47],
      ["99437", "Billing practitioner, each additional 30 minutes", 63.13, 43.76],
    ],
  },
  {
    program: "Principal Care Management",
    rows: [
      ["99424", "Physician or QHP, first 30 minutes", 87.51, 64.8],
      ["99425", "Physician or QHP, each additional 30 minutes", 61.46, 44.09],
      ["99426", "Clinical staff, first 30 minutes", 67.8, 44.09],
      ["99427", "Clinical staff, each additional 30 minutes", 54.11, 31.4],
    ],
  },
  {
    program: "Remote Patient Monitoring",
    rows: [
      ["99453", "Device setup and patient education", 21.71, 21.71],
      ["99445", "Device supply, 2 to 15 days of data", 52.11, 52.11],
      ["99454", "Device supply, 16 to 30 days of data", 52.11, 52.11],
      ["99470", "Treatment management, first 10 minutes", 26.05, 13.36],
      ["99457", "Treatment management, first 20 minutes", 51.77, 26.39],
      ["99458", "Treatment management, each additional 20 minutes", 41.42, 26.39],
    ],
  },
  {
    program: "Remote Therapeutic Monitoring",
    rows: [
      ["98975", "Setup and patient education", 21.71, 21.71],
      ["98984", "Respiratory device supply, 2 to 15 days", 52.11, 52.11],
      ["98976", "Respiratory device supply, 16 to 30 days", 52.11, 52.11],
      ["98985", "Musculoskeletal device supply, 2 to 15 days", 51.44, 51.44],
      ["98977", "Musculoskeletal device supply, 16 to 30 days", 51.44, 51.44],
      ["98979", "Treatment management, first 10 minutes", 26.39, 11.36],
      ["98980", "Treatment management, first 20 minutes", 54.11, 25.72],
      ["98981", "Treatment management, each additional 20 minutes", 41.42, 25.38],
    ],
  },
  {
    program: "Transitional Care Management",
    rows: [
      ["99495", "Moderate complexity, visit within 14 days", 220.11, 122.25],
      ["99496", "High complexity, visit within 7 days", 298.6, 166.34],
    ],
  },
];
