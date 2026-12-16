/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 7.01,
  suggestedWindowYears: 3,
  windows: { "1": 7.45, "3": 7.01, "5": 10.76 },
  rateNow: 45.3275,
  rateThen: 36.9913,
  thenDate: "2023-12-17",
  asOf: "2026-12-17",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
