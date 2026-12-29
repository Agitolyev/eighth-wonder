/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 5.9,
  suggestedWindowYears: 3,
  windows: { "1": 6.84, "3": 5.9, "5": 10.64 },
  rateNow: 45.1048,
  rateThen: 37.9824,
  thenDate: "2023-12-30",
  asOf: "2026-12-30",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
