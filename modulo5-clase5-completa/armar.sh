#!/bin/bash
# Une las dos mitades de la clase 5 del módulo 5 en una sola presentación:
#   primera mitad: modulo5-clase5-shapley (interpretabilidad con valores de Shapley, ejercicios 1 a 6)
#   descanso
#   segunda mitad: modulo5-clase5-ia (modelos de lenguaje, instrucciones, decisiones, imágenes, ejercicios 7 a 13, y el proyecto final)
# Cada mitad se arma con su propio codigo.py (su código y sus cifras); los dibujos de cada mitad van en su propio bloque de JavaScript.
# Uso: PY=/ruta/al/python bash modulo5-clase5-completa/armar.sh
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"; RAIZ="$AQUI/.."
S="$RAIZ/modulo5-clase5-shapley/fuentes"; I="$RAIZ/modulo5-clase5-ia/fuentes"
PY="${PY:-python3}"; TMP="$(mktemp -d)"
cat "$S"/p[0-9]*.html > "$TMP/s.html"; "$PY" "$S/codigo.py" "$TMP/s.html"
cat "$I"/p[0-9]*.html > "$TMP/i.html"; "$PY" "$I/codigo.py" "$TMP/i.html"
"$PY" - "$TMP/s.html" <<'PYEOF'
# La encuesta va una sola vez, al final de la segunda mitad
import re, sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
secs = re.split(r'(?=<section\b)', s)
s = ''.join(x for x in secs if 'encuesta.png' not in x)
open(p, 'w', encoding='utf-8').write(s)
PYEOF
cat "$TMP/s.html" "$AQUI/descanso.html" "$TMP/i.html" > "$TMP/laminas.html"
{ cat "$S/base.js" "$S"/hooks0_*.js
  echo "(function(){ /* primera mitad: Shapley */"; cat "$S"/hooks[1-9]*.js; echo "})();"
  echo "(function(){ /* segunda mitad: IA */"; cat "$I"/hooks[1-9]*.js; echo "})();"
  cat "$S/dibujos.js"; } > "$TMP/hooks_all.js"
"$PY" ~/.claude/skills/clase-diplomado/scripts/armar_presentacion.py "$TMP/laminas.html" "$TMP/hooks_all.js" "$AQUI/presentacion.html" \
  --titulo "Shapley y modelos de lenguaje · Módulo 5 · Clase 5" \
  --encabezado "Módulo 5 · Clase 5 · Primera mitad: interpretabilidad con valores de Shapley · Segunda mitad: modelos de lenguaje con Gemini y proyecto final" \
  --csv "concreto_resistencia.csv" --css "$S/extra.css"

# Los dos cuadernos, dentro de esta carpeta, con su botón de Colab apuntando aquí
( cd "$RAIZ/modulo5-clase5-shapley" && "$PY" mknb.py >/dev/null )
( cd "$RAIZ/modulo5-clase5-ia" && "$PY" mknb.py >/dev/null )
"$PY" - "$RAIZ" "$AQUI" <<'PYEOF'
import sys, pathlib
raiz, aqui = map(pathlib.Path, sys.argv[1:])
pares = [("modulo5-clase5-shapley/Modulo5_Clase5_Interpretabilidad_Shapley.ipynb", "Modulo5_Clase5_Parte1_Interpretabilidad_Shapley.ipynb"),
         ("modulo5-clase5-ia/Modulo5_Clase5_Parte2_Instrucciones_y_Decisiones.ipynb", "Modulo5_Clase5_Parte2_Modelos_de_Lenguaje.ipynb")]
for origen, nombre in pares:
    s = (raiz / origen).read_text(encoding="utf-8")
    s = s.replace(origen, f"modulo5-clase5-completa/{nombre}")
    (aqui / nombre).write_text(s, encoding="utf-8")
    print("cuaderno:", nombre)
PYEOF
