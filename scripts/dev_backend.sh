#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VENV_PY="$ROOT_DIR/backend/.venv/bin/python3"

if [[ ! -x "$VENV_PY" ]]; then
  cat <<'MSG' >&2
Backend virtualenv introuvable.
Initialise-le d'abord :
  cd the-life/backend
  python -m venv .venv
  source .venv/bin/activate
  pip install -r requirements.txt
MSG
  exit 1
fi

PYTHONPATH=backend "$VENV_PY" -m uvicorn backend.main:app --reload
