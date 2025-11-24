const automationTracks = [
  {
    title: "DAO & Plans",
    items: [
      "Scripts import/clean topo (MNT, levés) + couches standard",
      "Profils en long/travers (pentes mini, croisements réseaux)",
      "Cubatures + métrés → export CSV/XLSX (pré-BPU/DPGF)",
      "Templates plans AVP/PRO/EXE (charte graphique)",
    ],
  },
  {
    title: "Métrés & Docs",
    items: [
      "Génération CCTP/BPU/DPGF à partir des métrés",
      "Checklists normes (CEREMA/CERTU, pentes EP/EU, croisements)",
      "Phasage + synoptiques réseaux semi-automatisés",
    ],
  },
  {
    title: "Veille & Références",
    items: [
      "Scraper veille CEREMA/CERTU + règlements locaux",
      "Bibliothèque prix unitaires, blocs, sections types, détails",
      "Cartouches DWG / charte graphique unifiée",
    ],
  },
];

const modulesBacklog = [
  { title: "Import/clean topo", status: "À spécifier", eta: "TBD" },
  { title: "Profils auto (pentes, croisements)", status: "Backlog", eta: "TBD" },
  { title: "Cubatures + export métrés", status: "Backlog", eta: "TBD" },
  { title: "Génération CCTP/BPU/DPGF", status: "Backlog", eta: "TBD" },
  { title: "Check normes (EP/EU, croisements)", status: "Backlog", eta: "TBD" },
  { title: "Phasage & synoptiques réseaux", status: "Backlog", eta: "TBD" },
  { title: "Scraper veille normes", status: "Backlog", eta: "TBD" },
  { title: "Bibliothèque prix/blocs", status: "Backlog", eta: "TBD" },
];

const risks = [
  "Normalisation variable selon MOA et règlement local",
  "Données d'entrée hétérogènes (levés, MNT, SIG) à nettoyer",
  "Charge initiale pour définir gabarits (plans, prix, blocs)",
];

export function ProDevPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-sky-300">
          Pro Dev
        </p>
        <h1 className="text-3xl font-semibold text-slate-100">
          Projets à développer en priorité
        </h1>
        <p className="text-slate-400">
          Vue synthétique des prochains livrables, blocages et ressources nécessaires.
        </p>
      </header>

      <section className="grid gap-3 md:grid-cols-3">
        {automationTracks.map((track) => (
          <div
            key={track.title}
            className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 space-y-2"
          >
            <p className="text-sm font-semibold text-slate-100">{track.title}</p>
            <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
              {track.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-100">
            Modules / scripts à lancer
          </h3>
          <span className="text-xs text-slate-400">Découpage initial</span>
        </div>
        <div className="space-y-2">
          {modulesBacklog.map((proj) => (
            <div
              key={proj.title}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2"
            >
              <div>
                <p className="text-sm font-semibold text-slate-100">{proj.title}</p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-sky-500/15 px-2 py-1 text-sky-200">
                  {proj.status}
                </span>
                {proj.eta && (
                  <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-emerald-200">
                    {proj.eta}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 space-y-2">
        <h3 className="text-lg font-semibold text-slate-100">Risques / blocages</h3>
        <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
          {risks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 text-sm text-slate-200">
        <p className="font-semibold">Prochaine étape</p>
        <p className="text-slate-400">
          Raffiner les modules prioritaires (import topo, profils, cubatures) et fixer les normes/charte.
        </p>
      </section>
    </div>
  );
}
