#!/bin/bash
# Rearma modulo6-clase1/presentacion.html desde las piezas de esta carpeta.
# Uso: PY=/ruta/al/python bash fuentes/armar.sh
# Las cifras se leen de fuentes/datos.json. Para volver a entrenar las redes (unos tres minutos,
# con pandas, scikit-learn y tensorflow): python3 preparar_presentacion.py --recalcular
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"
PY="${PY:-python3}"
TMP="${TMP_CLASE:-$(mktemp -d)}"
mkdir -p "$TMP"
cat "$AQUI/p0.html" "$AQUI/p1.html" "$AQUI/p2.html" "$AQUI/p3.html" > "$TMP/laminas.html"
cat "$AQUI/hooks1.js" "$AQUI/hooks2.js" "$AQUI/hooks3.js" "$AQUI/hooks4.js" "$AQUI/hooks5.js" "$AQUI/dibujos.js" > "$TMP/hooks_all.js"
"$PY" ~/.claude/skills/clase-diplomado/scripts/armar_presentacion.py "$TMP/laminas.html" "$TMP/hooks_all.js" "$AQUI/../presentacion.html" \
  --titulo "Redes neuronales · Módulo 6 · Clase 1" \
  --encabezado "Módulo 6 · Clase 1 · Redes neuronales y la función de activación" \
  --csv diabetes_pima.csv --css "$AQUI/extra.css"
cd "$AQUI/.." && "$PY" preparar_presentacion.py | tail -5
