const weeklyFocus = [
  { label: "Objectif prioritaire", value: "Boucler offre Growth IA" },
  { label: "Livrables", value: "3 decks, 2 ateliers" },
  { label: "Slots deep work", value: "6h réservées" },
];

const roadmap = [
  { title: "Playbook onboarding", status: "En cours", owner: "Bruno", eta: "15 nov" },
  { title: "Pilote GR Q4", status: "À lancer", owner: "Bruno", eta: "18 nov" },
  { title: "Offre IA coaching", status: "Rédaction", owner: "Bruno", eta: "21 nov" },
];

const pipeline = [
  { client: "Alto", stage: "Discovery", value: "2.5k€", next: "Workshop 12/11" },
  { client: "NovaTech", stage: "Proposition", value: "5k€", next: "Devis 13/11" },
  { client: "ReAct", stage: "Closing", value: "4k€", next: "Signature 14/11" },
];

const tasks = [
  { title: "Préparer deck Sprint IA", due: "10 nov", effort: "2h" },
  { title: "Suivi client NovaTech", due: "11 nov", effort: "1h" },
  { title: "Retro semaine", due: "15 nov", effort: "45min" },
];

export function ProGeneralPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-800/80 bg-slate-950/70 px-3 py-2">
        {[
          { href: "#focus", label: "Focus" },
          { href: "#roadmap", label: "Roadmap" },
          { href: "#pipeline", label: "Pipeline" },
          { href: "#tasks", label: "Tâches" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-full border border-slate-800 px-3 py-1 text-xs font-semibold text-slate-200 transition hover:border-sky-500 hover:text-sky-200"
          >
            {item.label}
          </a>
        ))}
      </div>

      <section id="focus" className="grid gap-3 sm:grid-cols-3 scroll-mt-24">
        {weeklyFocus.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4"
          >
            <p className="text-xs uppercase tracking-widest text-slate-400">
              {item.label}
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-100">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      <section
        id="roadmap"
        className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 space-y-3 scroll-mt-24"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-100">Roadmap courte</h3>
          <span className="text-xs text-slate-400">Semaine du 10 nov</span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {roadmap.map((item) => (
            <div key={item.title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-3">
              <p className="text-sm font-semibold text-slate-100">{item.title}</p>
              <p className="text-xs text-slate-400">
                {item.status} · {item.owner} · {item.eta}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="pipeline"
        className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 space-y-3 scroll-mt-24"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-100">Pipeline</h3>
          <span className="text-xs text-slate-400">GR + Coaching</span>
        </div>
        <div className="space-y-2">
          {pipeline.map((deal) => (
            <div
              key={deal.client}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2"
            >
              <div>
                <p className="text-sm font-semibold text-slate-100">{deal.client}</p>
                <p className="text-xs text-slate-400">{deal.next}</p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-sky-500/15 px-2 py-1 text-sky-200">
                  {deal.stage}
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-emerald-200">
                  {deal.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="tasks"
        className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 space-y-3 scroll-mt-24"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-100">Tâches rapides</h3>
          <span className="text-xs text-slate-400">Focus exécution</span>
        </div>
        <div className="space-y-2">
          {tasks.map((task) => (
            <div
              key={task.title}
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2"
            >
              <div>
                <p className="text-sm font-semibold text-slate-100">{task.title}</p>
                <p className="text-xs text-slate-400">
                  Due {task.due} · {task.effort}
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-xs text-emerald-200">
                À faire
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 text-sm text-slate-200">
        <p className="font-semibold">Prochaine étape</p>
        <p className="text-slate-400">
          Caler un atelier hebdo “Pro Général” pour enrichir les données (objectifs, pipeline, docs).
        </p>
      </section>
    </div>
  );
}
