#!/usr/bin/env bash
# Vérifie un exemple sans appeler Claude : npm ci, node --check sur chaque .mjs, version du binaire du SDK.
# Usage : scripts/verifier-exemple.sh <dossier de l'exemple>
set -euo pipefail
cd "$1"
npm ci --no-audit --no-fund
find . -name "*.mjs" -not -path "./node_modules/*" | sort | while read -r f; do
  node --check "$f"
  echo "syntaxe ok : $f"
done
for bin in node_modules/@anthropic-ai/claude-agent-sdk-*/claude; do
  [ -x "$bin" ] && echo "binaire du SDK : $("$bin" --version)"
done
exit 0
