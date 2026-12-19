/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 6.39,
  suggestedWindowYears: 3,
  windows: { "1": 6.82, "3": 6.39, "5": 10.63 },
  rateNow: 45.2247,
  rateThen: 37.5516,
  thenDate: "2023-12-21",
  asOf: "2026-12-21",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
