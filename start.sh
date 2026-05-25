#!/usr/bin/env bash
# Forge Portal launcher entry point for Maktabah.
set -e
cd "$(dirname "$0")"

PORT="${PORT:-4400}"

# install only if node_modules is missing
if [ ! -d node_modules ]; then
  pnpm install
fi

exec pnpm exec next dev -p "$PORT"
