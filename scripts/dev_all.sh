#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VENV_PY="$ROOT_DIR/backend/.venv/bin/python3"
FRONT_DIR="$ROOT_DIR/frontend"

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

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js est requis (>=20.19). Installe-le avant de continuer." >&2
  exit 1
fi

NODE_VERSION_RAW="$(node -v)"
NODE_MAJOR="${NODE_VERSION_RAW#v}"
NODE_MAJOR="${NODE_MAJOR%%.*}"
NODE_MINOR_TMP="${NODE_VERSION_RAW#v$NODE_MAJOR.}"
NODE_MINOR="${NODE_MINOR_TMP%%.*}"

if [[ "$NODE_MAJOR" -lt 20 ]]; then
  echo "Node $NODE_VERSION_RAW détecté mais The Life requiert >= 20.19." >&2
  exit 1
fi

if [[ "$NODE_MAJOR" -eq 20 && "$NODE_MINOR" -lt 19 ]]; then
  echo "Node $NODE_VERSION_RAW détecté mais The Life requiert >= 20.19." >&2
  exit 1
fi

trap 'pkill -P $$ || true' EXIT

(
  cd "$ROOT_DIR"
  PYTHONPATH=backend "$VENV_PY" -m uvicorn backend.main:app --reload
) &

cd "$FRONT_DIR"
npm run dev
