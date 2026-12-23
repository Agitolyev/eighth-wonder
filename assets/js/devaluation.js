/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 6.16,
  suggestedWindowYears: 3,
  windows: { "1": 6.85, "3": 6.16, "5": 10.53 },
  rateNow: 44.9851,
  rateThen: 37.5964,
  thenDate: "2023-12-24",
  asOf: "2026-12-24",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
