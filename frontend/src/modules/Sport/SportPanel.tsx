const metrics = [
  { label: "Cardio", value: "3 séances", detail: "+1 vs semaine dernière" },
  { label: "Force", value: "+7% charge", detail: "cycle en cours" },
  { label: "Récup", value: "HRV 72", detail: "zone optimale" },
];

export function SportPanel() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900 to-slate-950 p-4"
        >
          <p className="text-sm text-slate-400">{metric.label}</p>
          <p className="text-2xl font-semibold">{metric.value}</p>
          <p className="text-xs text-slate-500">{metric.detail}</p>
        </div>
      ))}
    </div>
  );
}
