"""Cifras de la clase de Shapley: escribe fuentes/cifras_shap.json ([[clave]] en las láminas)
y fuentes/hooks1_datos.js (const DS = {...}, los datos de los dibujos). Uso: python cifras.py"""
import json, itertools
import numpy as np, pandas as pd, shap
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score

d = pd.read_csv("../datos/concreto_resistencia.csv")
X = d.drop(columns="resistencia"); y = d["resistencia"]; cols = list(X.columns)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=0)
lin = LinearRegression().fit(Xtr, ytr)
rf = RandomForestRegressor(n_estimators=300, random_state=0, n_jobs=-1).fit(Xtr, ytr)
pl, pr = lin.predict(Xte), rf.predict(Xte)
ex = shap.TreeExplainer(rf)
sv = ex(Xte)
V = sv.values; base = float(sv.base_values[0])
imp = pd.Series(np.abs(V).mean(0), index=cols).sort_values(ascending=False)

# Dos mezclas del conjunto de prueba: una joven y débil, otra madura y fuerte
pred = pd.Series(pr, index=Xte.index)
jov = pred[(Xte.edad <= 7)].sub(20).abs().idxmin()
fue = pred[(Xte.edad >= 28)].sub(60).abs().idxmin()
def cascada(i):
    k = list(Xte.index).index(i)
    return {"fila": int(i), "x": {c: float(X.loc[i, c]) for c in cols}, "real": float(y[i]),
            "pred": round(float(pr[k]), 1), "base": round(base, 1),
            "shap": {c: round(float(V[k, j]), 2) for j, c in enumerate(cols)}}

# Abejas: 250 mezclas de prueba, valor normalizado de cada columna y su Shapley
rng = np.random.RandomState(0); sub = np.arange(len(Xte))
abejas = {c: [[round(float(V[i, j]), 2), round(float((Xte.iloc[i, j] - X[c].min()) / (X[c].max() - X[c].min())), 3)] for i in sub]
          for j, c in enumerate(cols)}
dep_edad = [[float(Xte.edad.iloc[i]), round(float(V[i, cols.index("edad")]), 2)] for i in range(len(Xte))]
dep_agua = [[float(Xte.agua.iloc[i]), round(float(V[i, cols.index("agua")]), 2)] for i in range(len(Xte))]
edad_media = Xte.assign(s=V[:, cols.index("edad")]).groupby("edad").s.mean().round(1)

# El juego de los tres contratistas (miles de dólares)
v = {(): 0, ("A",): 12, ("B",): 6, ("C",): 0, ("A", "B"): 24, ("A", "C"): 18, ("B", "C"): 12, ("A", "B", "C"): 36}
val = lambda s: v[tuple(sorted(s))]
ordenes = []
for o in itertools.permutations("ABC"):
    hecho, m = [], {}
    for p in o:
        m[p] = val(hecho + [p]) - val(hecho); hecho.append(p)
    ordenes.append({"orden": "".join(o), "aporte": m})
shapley = {p: sum(o["aporte"][p] for o in ordenes) / 6 for p in "ABC"}

r = lambda x, n=1: round(float(x), n)
C = {
  "n_mezclas": len(d), "n_entreno": len(Xtr), "n_prueba": len(Xte),
  "mae_lin": r(mean_absolute_error(yte, pl), 2), "r2_lin": r(r2_score(yte, pl), 2),
  "mae_rf": r(mean_absolute_error(yte, pr), 2), "r2_rf": r(r2_score(yte, pr), 2),
  "base": r(base), "media_y": r(ytr.mean()),
  "imp1": imp.index[0], "imp2": imp.index[1], "imp3": imp.index[2],
  "edad_3": r(edad_media[3]), "edad_7": r(edad_media[7]), "edad_28": r(edad_media[28]), "edad_56": r(edad_media[56]), "edad_90": r(edad_media[90]),
  "corr_agua_shap": r(np.corrcoef(Xte.agua, V[:, cols.index("agua")])[0, 1], 2),
  "corr_aditivo_agua": r(np.corrcoef(d.aditivo, d.agua)[0, 1], 2),
  "fila_joven": int(jov), "fila_fuerte": int(fue),
  "sh_A": r(shapley["A"]), "sh_B": r(shapley["B"]), "sh_C": r(shapley["C"]),
}
cj, cf = cascada(jov), cascada(fue)
C.update({"joven_pred": cj["pred"], "joven_real": r(cj["real"]), "joven_edad": int(cj["x"]["edad"]),
          "fuerte_pred": cf["pred"], "fuerte_real": r(cf["real"]), "fuerte_edad": int(cf["x"]["edad"])})
DS = {"cols": cols, "imp": {k: round(float(x), 2) for k, x in imp.items()}, "joven": cj, "fuerte": cf,
      "abejas": abejas, "dep_edad": dep_edad, "dep_agua": dep_agua,
      "edad_media": {int(k): float(x) for k, x in edad_media.items()},
      "juego": {"v": {"".join(k) or "-": x for k, x in v.items()}, "ordenes": ordenes, "shapley": shapley},
      "fila_ejemplo": {c: float(X.iloc[0][c]) for c in cols} | {"resistencia": float(y.iloc[0])},
      "metricas": {"lin": [C["mae_lin"], C["r2_lin"]], "rf": [C["mae_rf"], C["r2_rf"]]}}
# Quitar columnas a la mezcla 496: la predicción del bosque para cada grupo de columnas presentes (256 grupos;
# el bit j es la columna cols[j]). Una columna ausente no decide en los cortes: se siguen las dos ramas,
# pesadas por cuántas mezclas de entrenamiento fueron a cada lado. Es el mismo cálculo de TreeExplainer.
def _esperado(t, x, S):
    L, R, f, th, val_, w = t.children_left, t.children_right, t.feature, t.threshold, t.value[:, 0, 0], t.weighted_n_node_samples
    def rec(n):
        if L[n] == -1: return val_[n]
        if f[n] in S: return rec(L[n] if x[f[n]] <= th[n] else R[n])
        return (w[L[n]] * rec(L[n]) + w[R[n]] * rec(R[n])) / w[n]
    return rec(0)
_x = X.loc[fue].values.astype(float)
DS["quitar"] = [round(float(np.mean([_esperado(e.tree_, _x, {j for j in range(8) if m >> j & 1}) for e in rf.estimators_])), 2) for m in range(256)]
coma = lambda v: (f"{v:,}".replace(",", " ").replace(".", ",").replace(" ", ".") if isinstance(v, float) else (f"{v:,}".replace(",", ".") if isinstance(v, int) and abs(v) >= 1000 else v))
open("fuentes/cifras_shap.json", "w").write(json.dumps({k: coma(v) for k, v in C.items()}, ensure_ascii=False, indent=1))
open("fuentes/hooks1_datos.js", "w").write("/* Datos de los dibujos (los escribe cifras.py) */\nconst DS = " + json.dumps(DS, ensure_ascii=False) + ";\n")
print(json.dumps(C, ensure_ascii=False, indent=1)); print(json.dumps(cj, ensure_ascii=False)); print(json.dumps(cf, ensure_ascii=False))
