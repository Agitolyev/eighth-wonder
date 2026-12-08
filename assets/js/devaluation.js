/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 7.08,
  suggestedWindowYears: 3,
  windows: { "1": 7.03, "3": 7.08, "5": 10.59 },
  rateNow: 45.0266,
  rateThen: 36.6722,
  thenDate: "2023-12-09",
  asOf: "2026-12-09",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
