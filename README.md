# The Life

Cockpit personnel modulaire pour piloter planning, santé, nutrition, finances et activités pro.

## Architecture

```
the-life/
├── backend/        # FastAPI + SQLite (prévu PostgreSQL)
│   ├── core/       # Config & settings
│   ├── database/   # SQLAlchemy, schémas Pydantic
│   ├── routes/     # Modules REST (planning, finance, sport, nutrition, pro)
│   └── services/   # Registry pour activer/désactiver les modules
├── frontend/       # React + Vite + Tailwind (modules visuels)
└── .vscode/        # Paramétrage VS Code (launchers + tasks)
```

## Pré‑requis

- Python 3.12+
- Node.js 20.19+ (Vite 7 le requiert – Node 18 fonctionne mais affiche un warning)
- npm 9+
- Vérifier la version de Node : `node -v`

## Démarrage rapide (tout en une commande)

```bash
cd the-life
./scripts/dev_all.sh
```

Cette commande lance FastAPI (backend) + Vite (frontend) et arrête tout avec `Ctrl+C`.

## Backend FastAPI

```bash
cd the-life/backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
PYTHONPATH=backend uvicorn backend.main:app --reload
# ou bien, depuis la racine : ./scripts/dev_backend.sh
# insérer les données de démo : ./backend/.venv/bin/python scripts/seed_planning.py
```

Endpoints de base disponibles : `/health`, `/planning/events`, `/finance/snapshots`, `/sport/metrics/sample`, `/nutrition/summary`, `/pro/...`.

## Frontend React

```bash
cd the-life/frontend
cp .env.example .env.local # optionnel pour surcharger l'API
npm install
npm run dev
# ou bien, depuis la racine : ./scripts/dev_frontend.sh
```

Le build de prod se fait via `npm run build` (génération `frontend/dist`).

## VS Code / Productivité

- `.vscode/launch.json` : lancer FastAPI (uvicorn) ou Vite directement.
- `.vscode/tasks.json` : tâches shell prêtes (`backend:uvicorn`, `frontend:dev`, `frontend:build`).
- `.vscode/settings.json` : interp. Python pointant vers `.venv`, format on save, exclusions.

## Git & GitHub

Le repo est initialisé (`git init`, branche `main`). Étapes suivantes :

```bash
cd the-life
git add .
git commit -m "chore: bootstrap The Life"
git remote add origin git@github.com:<owner>/the-life.git
git push -u origin main
```

## Roadmap technique

1. **API Planning** : connecter à Google Calendar + règles de collision avancées.
2. **Santé & Nutrition** : persistance réelle via SQLAlchemy, import montre connectée / Cron.
3. **Finances** : intégrations bancaires + import CSV, calcul du patrimoine net.
4. **Modules Pro** : automatiser factures/devis, ajouter `ProFormation`, `ProCompta`.
5. **IA Coach** : recommandation automatique d’emploi du temps selon objectifs hebdo.

## Notes

- SQLite par défaut (`the_life.db`). Prévoir switch vers PostgreSQL via `DATABASE_URL`.
- Axios déjà câblé (`src/lib/api.ts`) pour pointer vers `VITE_API_URL`.
- Tailwind + mise en page modulaire pour bâtir rapidement chaque panneau.
