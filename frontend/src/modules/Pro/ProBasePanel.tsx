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
      <div className="md:col-span-2">
        <a
          href="/pro.html"
          className="flex items-center justify-between rounded-2xl border border-sky-500/40 bg-sky-500/10 px-4 py-3 text-sky-100 transition hover:border-sky-400 hover:bg-sky-500/15"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-sky-200">
            Pro Général – page dédiée
            </p>
            <p className="text-sm text-slate-100">
              Ouvrir la vue complète avec roadmap, pipeline et tâches.
            </p>
          </div>
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </a>
        <a
          href="/pro-dev.html"
          className="mt-3 flex items-center justify-between rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-emerald-100 transition hover:border-emerald-400 hover:bg-emerald-500/15"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-200">
              Pro Dev – projets à développer
            </p>
            <p className="text-sm text-slate-100">
              Accéder à la page dédiée aux prochains devs.
            </p>
          </div>
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
