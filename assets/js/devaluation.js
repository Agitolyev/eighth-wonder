/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 7.46,
  suggestedWindowYears: 3,
  windows: { "1": 6.56, "3": 7.46, "5": 10.63 },
  rateNow: 45.1173,
  rateThen: 36.3535,
  thenDate: "2023-12-02",
  asOf: "2026-12-02",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
