#!/usr/bin/env bash
# Vérifie tous les exemples du dépôt (c'est ce que fait la CI).
set -uo pipefail
cd "$(dirname "$0")/.."
echecs=0
while read -r pkg; do
  dir=$(dirname "$pkg")
  echo "::group::$dir"
  if ! bash scripts/verifier-exemple.sh "$dir"; then
    echo "::error::$dir a échoué"
    echecs=$((echecs + 1))
  fi
  echo "::endgroup::"
done < <(find . -name package.json -not -path "*/node_modules/*" | sort)
echo "Exemples en échec : $echecs"
[ "$echecs" -eq 0 ]
