/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 7.02,
  suggestedWindowYears: 3,
  windows: { "1": 7.45, "3": 7.02, "5": 10.92 },
  rateNow: 45.3354,
  rateThen: 36.9913,
  thenDate: "2023-12-15",
  asOf: "2026-12-15",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
