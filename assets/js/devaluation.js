/* AUTO-GENERATED from assets/data/devaluation.csv by scripts/update-devaluation.mjs.
 * Do not edit by hand — the daily "Update devaluation" workflow overwrites it.
 * Trailing UAH/USD drift from NBU official rates — the calculator's
 * SUGGESTED devaluation assumption, not a forecast. Static snapshot:
 * nothing is fetched at runtime, so the app runs offline. */
window.DEVAL = {
  suggestedPct: 5.83,
  suggestedWindowYears: 3,
  windows: { "1": 7.15, "3": 5.83, "5": 10.62 },
  rateNow: 45.1834,
  rateThen: 38.1159,
  thenDate: "2024-01-04",
  asOf: "2027-01-04",
  source: "National Bank of Ukraine official rates (bank.gov.ua)",
};
