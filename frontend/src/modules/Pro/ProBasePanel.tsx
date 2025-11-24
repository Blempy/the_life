const objectives = [
  {
    title: "Focus Produit",
    items: ["Roadmap Q1", "Framework onboarding", "Playbook IA"],
  },
  {
    title: "Relations",
    items: ["1 café / semaine", "2 contenus LinkedIn", "Newsletter pro"],
  },
];

export function ProBasePanel() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {objectives.map((objective) => (
        <div
          key={objective.title}
          className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4"
        >
          <h3 className="text-lg font-semibold mb-3">{objective.title}</h3>
          <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
            {objective.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
