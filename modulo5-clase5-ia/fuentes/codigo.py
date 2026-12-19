"""Pone en las láminas el código del cuaderno: cambia {{codigo:i/CLAVE}} por el bloque de BLOQUES en bloques_*.py
(una por bloque de la clase), con colores. Admite {{codigo:i/CLAVE|desde|hasta}}. Cambia [[clave]] por fuentes/cifras_*.json.
Uso: python codigo.py laminas.html"""
import html, keyword, re, sys, json, importlib
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ))
BLOQUES = {}
for f in sorted(RAIZ.glob('bloques_*.py')):
    m = importlib.import_module(f.stem)
    BLOQUES.update({f"i/{k}": v for k, v in m.BLOQUES.items()})
PATRON = re.compile(r'(?P<c>#[^\n]*)|(?P<s>"""[\s\S]*?"""|f?"[^"\n]*"|f?\'[^\'\n]*\')|(?P<n>\b\d[\d_]*\.?\d*\b)|(?P<w>[A-Za-z_áéíóúñ][\wáéíóúñ]*)(?P<p>(?=\())?')
def color(t):
    out, i = [], 0
    for m in PATRON.finditer(t):
        out.append(html.escape(t[i:m.start()], quote=False)); x = html.escape(m.group(0), quote=False); i = m.end()
        k = 'c' if m.group('c') else 's' if m.group('s') else 'n' if m.group('n') else 'k' if keyword.iskeyword(m.group('w') or '') else 'f' if m.group('p') is not None else ''
        out.append(f'<span class="t-{k}">{x}</span>' if k else x)
    return ''.join(out) + html.escape(t[i:], quote=False)
def cambia(m):
    ls = BLOQUES[m.group(1)].split('\n')
    if m.group(2): ls = ls[int(m.group(2)) - 1:int(m.group(3))]
    return color('\n'.join(ls))
ruta = Path(sys.argv[1]); s = ruta.read_text(encoding='utf-8')
faltan_c = sorted(set(k for k in re.findall(r'\{\{codigo:([\w./-]+)', s) if k not in BLOQUES))
assert not faltan_c, f'bloques de código que no existen: {faltan_c}'
s, n = re.subn(r'\{\{codigo:([\w./-]+)(?:\|(\d+)\|(\d+))?\}\}', cambia, s)
CIFRAS = {}
for f in sorted(Path(__file__).resolve().parent.glob('cifras_*.json')):
    CIFRAS.update(json.loads(f.read_text(encoding='utf-8')))
faltan = sorted(set(k for k in re.findall(r'\[\[([\w]+)\]\]', s) if k not in CIFRAS))
assert not faltan, f'cifras que no están en cifras_*.json: {faltan}'
s, m = re.subn(r'\[\[([\w]+)\]\]', lambda x: str(CIFRAS[x.group(1)]), s)
ruta.write_text(s, encoding='utf-8'); print('bloques de código:', n, '· cifras:', m)
