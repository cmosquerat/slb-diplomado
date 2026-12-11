"""
Machine Learning for Petroleum Engineers Using Python
Modulo 6 - Clase 1: inserta los datos en presentacion.html.

Escribe el diccionario D entre los marcadores /*DATOS*/ y /*FIN_DATOS*/.
Todo se calcula con las funciones de cifras.py, así que los gráficos de las
láminas muestran los mismos números que el cuaderno.
  D.o   la onda (datos de ejemplo): los puntos y lo que predice cada red entrenada en Keras
  D.p   la diabetes: la tabla, la red base, la red grande, la parada temprana y los modelos del módulo 3

Entrenar las redes toma unos tres minutos. Por eso el resultado se guarda en
fuentes/datos.json y se reutiliza en cada armado.

Uso:  python3 preparar_presentacion.py                # usa fuentes/datos.json si existe
      python3 preparar_presentacion.py --diabetes     # vuelve a entrenar solo las redes de la diabetes
      python3 preparar_presentacion.py --recalcular   # vuelve a entrenar todas las redes
"""

import json
import re
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
HTML = AQUI / "presentacion.html"
CACHE = AQUI / "fuentes" / "datos.json"


def calcular_onda():
    import numpy as np

    import cifras as c

    L = lambda a, d=3: np.round(np.asarray(a, dtype=float), d).tolist()
    r3 = lambda v: round(float(v), 3)
    x, y = c.onda()
    O, Q = c.onda_redes(x, y), c.onda_quiebres(x, y)
    corta = lambda d: {"r2": r3(d["r2"]), "curva": L(d["curva"])}
    return {"x": L(x), "y": L(y), "rej": L(c.REJILLA, 2),
            "recta": corta(O["recta"]), "sin": corta(O["sin"]), "sin3": corta(O["sin3"]), "relu16": corta(O["relu16"]),
            "activ": {a: corta(O["activ"][a]) for a in c.ACTIVACIONES},
            "perdida": L(O["activ"]["relu"]["perdida"], 4),
            "q": {str(n): {"r2": r3(q["r2"]), "sesgo": round(q["pesos"]["sesgo"], 4), "neuronas": L(q["pesos"]["neuronas"], 4)} for n, q in Q.items()}}


def calcular_diabetes():
    import numpy as np

    import cifras as c

    L = lambda a, d=3: np.round(np.asarray(a, dtype=float), d).tolist()
    r3 = lambda v: round(float(v), 3)
    T = c.diabetes()
    R = c.diabetes_modelos(T)

    def red(d):
        h = d["hist"]
        return {"perdida": L(h["loss"]), "valPerdida": L(h["val_loss"]), "acierto": L(h["accuracy"]), "valAcierto": L(h["val_accuracy"]),
                "ent": r3(h["accuracy"][-1]), "val": r3(h["val_accuracy"][-1]), "pru": r3(d["pru"]),
                "mejor": int(np.argmin(h["val_loss"])) + 1}

    base, grande, parada = red(R["base"]), red(R["grande"]), red(R["parada"])
    base.update(parametros=R["base"]["parametros"], prob=L(R["base"]["prob"], 2), real=R["base"]["real"])
    grande.update(parametros=R["grande"]["parametros"])
    parada.update(epocas=R["parada"]["epocas"])
    return {"n": len(T), "pos": int(T["diabetes"].sum()), "cols": list(T.columns),
            "cabeza": T.head(5).values.tolist(),
            "resumen": {k: [float(T[k].min()), float(T[k].median()), float(T[k].max())] for k in T.columns},
            "ceros": {k: int((T[k] == 0).sum()) for k in c.ENTRADAS},
            "nEnt": R["n_ent"], "nVal": R["n_val"], "nPru": R["n_pru"],
            "logistica": r3(R["logistica"]), "bosque": r3(R["bosque"]),
            "base": base, "grande": grande, "parada": parada,
            "sinEscala": {"pru": r3(R["sin_escala"]["pru"]), "error1": round(R["sin_escala"]["error1"], 2)}}


def calcular_mnist():
    import base64

    import numpy as np

    import cifras as c

    L = lambda a, d=3: np.round(np.asarray(a, dtype=float), d).tolist()
    r3 = lambda v: round(float(v), 3)
    b64 = lambda img: base64.b64encode(np.asarray(img, dtype="uint8").tobytes()).decode("ascii")
    R, (img_ent, dig_ent, img_pru, dig_pru) = c.mnist_modelos()
    B = R["base"]
    # dos imágenes de cada dígito para la muestra, cuatro aciertos y cuatro errores para la lámina de las probabilidades
    muestra = [int(i) for d in range(10) for i in np.where(dig_ent == d)[0][:2]]
    bien = [int(i) for i in np.where(B["pred"] == dig_pru)[0][:4]]
    mal = [int(i) for i in np.where(B["pred"] != dig_pru)[0][:4]]
    caso = lambda i: {"img": b64(img_pru[i]), "real": int(dig_pru[i]), "dice": int(B["pred"][i]), "prob": L(B["prob"][i], 3)}
    fallos = lambda acierto: int(round((1 - float(acierto)) * len(img_pru)))   # imágenes de prueba que el modelo no acierta
    hist = lambda h: {"perdida": L(h["loss"]), "valPerdida": L(h["val_loss"]), "acierto": L(h["accuracy"]), "valAcierto": L(h["val_accuracy"])}
    return {"nEnt": int(len(img_ent)), "nPru": int(len(img_pru)), "nVal": R["n_val"], "primeras": dig_ent[:10].tolist(),
            "uno": {"img": b64(img_ent[0]), "es": int(dig_ent[0])},
            "muestra": [{"img": b64(img_ent[i]), "es": int(dig_ent[i])} for i in muestra],
            "base": dict(hist(B["hist"]), ent=r3(B["hist"]["accuracy"][-1]), val=r3(B["hist"]["val_accuracy"][-1]), pru=r3(B["pru"]),
                         parametros=B["parametros"], errores=B["errores"]),
            "casos": [caso(i) for i in bien[:2] + mal[:2]],
            "tasas": [dict(hist(t["hist"]), tasa=t["tasa"], val=r3(t["hist"]["val_accuracy"][-1]), pru=r3(t["pru"]), errores=fallos(t["pru"])) for t in R["tasas"]],
            "tamanos": [{"capas": t["capas"], "parametros": t["parametros"], "ent": r3(t["hist"]["accuracy"][-1]), "val": r3(t["hist"]["val_accuracy"][-1]),
                         "pru": r3(t["pru"]), "errores": fallos(t["pru"]), "segundos": round(t["segundos"], 1)} for t in R["tamanos"]],
            "logistica": r3(R["logistica"]), "bosque": r3(R["bosque"]), "avisos": R["logistica_avisos"],
            "erroresLogistica": fallos(R["logistica"]), "erroresBosque": fallos(R["bosque"]),
            "segundos": {"logistica": round(R["logistica_seg"]), "bosque": round(R["bosque_seg"])}}


D = json.loads(CACHE.read_text(encoding="utf-8")) if CACHE.exists() else {}
if "--recalcular" in sys.argv or "o" not in D:
    D["o"] = calcular_onda()
    print("onda: redes entrenadas de nuevo")
if "--recalcular" in sys.argv or "--diabetes" in sys.argv or "p" not in D:
    D["p"] = calcular_diabetes()
    print("diabetes: redes entrenadas de nuevo")
if "--recalcular" in sys.argv or "--mnist" in sys.argv or "m" not in D:
    D["m"] = calcular_mnist()
    print("MNIST: redes entrenadas de nuevo")
D = {"o": D["o"], "p": D["p"], "m": D["m"]}
CACHE.write_text(json.dumps(D, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

if HTML.exists():
    txt = HTML.read_text(encoding="utf-8")
    nuevo, n = re.subn(r"/\*DATOS\*/.*?/\*FIN_DATOS\*/", lambda m_: "/*DATOS*/" + json.dumps(D, ensure_ascii=False, separators=(",", ":")) + "/*FIN_DATOS*/", txt, flags=re.S)
    assert n == 1, "no encontré los marcadores de datos"
    HTML.write_text(nuevo, encoding="utf-8")
    print(f"datos insertados: {len(json.dumps(D)) / 1024:.0f} KB")
o, p = D["o"], D["p"]
print("onda: recta", o["recta"]["r2"], "| sin", o["sin"]["r2"], o["sin3"]["r2"], "| relu16", o["relu16"]["r2"], "| activ", {a: v["r2"] for a, v in o["activ"].items()}, "| neuronas", {n: q["r2"] for n, q in o["q"].items()})
print("diabetes: logística", p["logistica"], "| bosque", p["bosque"], "| base", {k: p["base"][k] for k in ("ent", "val", "pru", "parametros")},
      "| grande", {k: p["grande"][k] for k in ("ent", "val", "pru", "mejor", "parametros")}, "| parada", {k: p["parada"][k] for k in ("epocas", "mejor", "pru")}, "| sin estandarizar", p["sinEscala"])
m = D["m"]
print("MNIST: base", {k: m["base"][k] for k in ("ent", "val", "pru", "parametros", "errores")}, "| tasas", [(t["tasa"], t["pru"]) for t in m["tasas"]],
      "| tamaños", [(t["capas"], t["parametros"], t["ent"], t["pru"], t["segundos"]) for t in m["tamanos"]], "| logística", m["logistica"], m["avisos"], "| bosque", m["bosque"], m["segundos"])
