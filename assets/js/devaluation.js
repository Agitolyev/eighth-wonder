/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 6.18,
  suggestedWindowYears: 3,
  windows: { "1": 6.65, "3": 6.18, "5": 10.51 },
  rateNow: 44.9557,
  rateThen: 37.5525,
  thenDate: "2023-12-25",
  asOf: "2026-12-25",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
