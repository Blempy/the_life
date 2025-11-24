#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR/frontend"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js est requis (20.19+). Installe-le puis relance ce script." >&2
  exit 1
fi

NODE_VERSION_RAW="$(node -v)"
NODE_MAJOR="${NODE_VERSION_RAW#v}"
NODE_MAJOR="${NODE_MAJOR%%.*}"

if [[ "$NODE_MAJOR" -lt 20 ]]; then
  echo "Node $NODE_VERSION_RAW détecté mais The Life requiert >= 20.19." >&2
  exit 1
fi

npm run dev
