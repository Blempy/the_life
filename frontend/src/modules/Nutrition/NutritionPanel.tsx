const macroData = [
  { label: "Calories", value: "2 280 kcal", tone: "text-amber-300" },
  { label: "Protéines", value: "150 g", tone: "text-sky-300" },
  { label: "Glucides", value: "210 g", tone: "text-emerald-300" },
  { label: "Lipides", value: "70 g", tone: "text-rose-300" },
];

export function NutritionPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {macroData.map((macro) => (
        <div
          key={macro.label}
          className="rounded-2xl bg-slate-950/40 border border-slate-800 px-4 py-5"
        >
          <p className="text-sm text-slate-400">{macro.label}</p>
          <p className={`text-xl font-semibold ${macro.tone}`}>{macro.value}</p>
        </div>
      ))}
    </div>
  );
}
