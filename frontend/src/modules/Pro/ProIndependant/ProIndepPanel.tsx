const pipeline = [
  { stage: "Discovery", value: "3 leads actifs" },
  { stage: "Propositions", value: "2 en cours" },
  { stage: "Closing", value: "1 contrat (4k€)" },
];

export function ProIndepPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {pipeline.map((step) => (
        <div
          key={step.stage}
          className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-4"
        >
          <p className="text-sm text-slate-400">{step.stage}</p>
          <p className="text-lg font-semibold">{step.value}</p>
        </div>
      ))}
    </div>
  );
}
