#!/bin/bash
# Rearma modulo5-clase5-shapley/presentacion.html. Uso: PY=/ruta/al/python bash fuentes/armar.sh
#   p0*.html portada · p1*.html Shapley (concepto) · p2*.html ejercicios y tablero · p9*.html cierre
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"
PY="${PY:-python3}"
TMP="${TMP_CLASE:-$(mktemp -d)}"
mkdir -p "$TMP"
cat "$AQUI"/p[0-9]*.html > "$TMP/laminas.html"
"$PY" "$AQUI/codigo.py" "$TMP/laminas.html"
cat "$AQUI/base.js" "$AQUI"/hooks[0-9]*.js "$AQUI/dibujos.js" > "$TMP/hooks_all.js"
"$PY" ~/.claude/skills/clase-diplomado/scripts/armar_presentacion.py "$TMP/laminas.html" "$TMP/hooks_all.js" "$AQUI/../presentacion.html" \
  --titulo "Interpretabilidad con valores de Shapley · Módulo 5 · Clase 5" \
  --encabezado "Módulo 5 · Clase 5 · ¿Por qué el modelo dijo eso? Interpretabilidad con valores de Shapley" \
  --csv "concreto_resistencia.csv" --css "$AQUI/extra.css"
