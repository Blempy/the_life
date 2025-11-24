const networkHighlights = [
  { label: "Rendez-vous", value: "2 events", tone: "text-secondary" },
  { label: "Rencontres clés", value: "5 follow-ups", tone: "text-amber-300" },
  { label: "Opportunités", value: "3 deals", tone: "text-emerald-300" },
];

export function ProGrPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {networkHighlights.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-slate-800/70 bg-slate-900/60 p-4"
        >
          <p className="text-sm text-slate-400">{item.label}</p>
          <p className={`text-xl font-semibold ${item.tone}`}>{item.value}</p>
        </div>
      ))}
    </div>
  );
}
