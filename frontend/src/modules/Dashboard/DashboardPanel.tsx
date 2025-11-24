export function DashboardPanel() {
  const kpis = [
    { label: "Focus", value: "Deep Work x2", tone: "text-secondary" },
    { label: "Vitalité", value: "7h12 sommeil", tone: "text-success" },
    { label: "Finance", value: "+4.5% MTD", tone: "text-accent" },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className="rounded-2xl bg-slate-950/40 border border-slate-800 px-4 py-5"
        >
          <p className="text-sm text-slate-400">{kpi.label}</p>
          <p className={`text-2xl font-semibold ${kpi.tone}`}>{kpi.value}</p>
        </div>
      ))}
    </div>
  );
}
