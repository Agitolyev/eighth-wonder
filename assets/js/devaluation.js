/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 5.79,
  suggestedWindowYears: 3,
  windows: { "1": 6.91, "3": 5.79, "5": 10.56 },
  rateNow: 44.969,
  rateThen: 37.9824,
  thenDate: "2023-12-29",
  asOf: "2026-12-29",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
