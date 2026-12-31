/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 6.08,
  suggestedWindowYears: 3,
  windows: { "1": 7.11, "3": 6.08, "5": 10.71 },
  rateNow: 45.363,
  rateThen: 38.002,
  thenDate: "2024-01-01",
  asOf: "2027-01-01",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
