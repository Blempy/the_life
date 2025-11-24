const financeHighlights = [
  { label: "Patrimoine", value: "312 k€", delta: "+2.1%" },
  { label: "Cashflow", value: "+4.2 k€/mois", delta: "+320 €" },
  { label: "Investissements", value: "PEA +5.8%", delta: "+1.8%" },
];

export function FinancePanel() {
  return (
    <div className="space-y-3">
      {financeHighlights.map((highlight) => (
        <div
          key={highlight.label}
          className="flex items-center justify-between rounded-2xl border border-slate-800 px-4 py-3"
        >
          <div>
            <p className="text-sm text-slate-400">{highlight.label}</p>
            <p className="text-2xl font-semibold">{highlight.value}</p>
          </div>
          <span className="text-sm text-emerald-300">{highlight.delta}</span>
        </div>
      ))}
    </div>
  );
}
