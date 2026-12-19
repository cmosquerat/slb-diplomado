#!/bin/bash
# Rearma modulo5-clase5-ia/presentacion.html. Uso: PY=/ruta/al/python bash fuentes/armar.sh
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"
PY="${PY:-python3}"
TMP="${TMP_CLASE:-$(mktemp -d)}"
mkdir -p "$TMP"
cat "$AQUI"/p[0-9]*.html > "$TMP/laminas.html"
"$PY" "$AQUI/codigo.py" "$TMP/laminas.html"
cat "$AQUI/base.js" "$AQUI"/hooks[0-9]*.js "$AQUI/dibujos.js" > "$TMP/hooks_all.js"
"$PY" ~/.claude/skills/clase-diplomado/scripts/armar_presentacion.py "$TMP/laminas.html" "$TMP/hooks_all.js" "$AQUI/../presentacion.html" \
  --titulo "Darle instrucciones a un modelo · Módulo 5 · Clase 5 · Parte 2" \
  --encabezado "Módulo 5 · Clase 5 · Parte 2 · Instrucciones, decisiones e imágenes con Gemini" \
  --csv "accidentes_petroleros.csv" --css "$AQUI/extra.css"
