"""Cifras del ejercicio 5 (Shapley con la operación diaria de los pozos de Volve).
Escribe fuentes/cifras_ej5.json ([[clave]] en las láminas) y la línea de datos de fuentes/hooks2b_ejercicio.js
(const P5 = {...}). Repite el código del cuaderno (bloques 5 y e5 de mknb.py). Uso: python cifras_ej5.py"""
import json, re
import numpy as np, pandas as pd, shap
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score
import mknb

# El día que se pregunta: el F-14 abrió pocas horas y es un día de prueba (el modelo no lo vio)
POZO, FECHA = "15/9-F-14", "2011-07-07"
# La fila que se dibuja en el caso: un día completo del mismo pozo, una semana antes
FECHA_EJ = "2011-07-01"
assert POZO in mknb.BLOQUES["e5"] and FECHA in mknb.BLOQUES["e5"], "el día del ejercicio no coincide con mknb.py"

crudo = pd.read_csv("../datos/operacion_pozos_volve.csv")
pozos = crudo[(crudo["p_fondo"] > 0) & (crudo["p_cabeza"] > 0)]
cols = ["horas", "p_fondo", "p_cabeza", "t_cabeza", "choke", "dp_choke"]
X5, y5 = pozos[cols], pozos["oil"]
X5_entreno, X5_prueba, y5_entreno, y5_prueba = train_test_split(X5, y5, test_size=0.2, random_state=0)
bosque5 = RandomForestRegressor(n_estimators=100, random_state=0).fit(X5_entreno, y5_entreno)
explicador5 = shap.TreeExplainer(bosque5)
valores5 = explicador5(X5_prueba)
imp = pd.Series(np.abs(valores5.values).mean(0), index=cols).sort_values(ascending=False)
pr = bosque5.predict(X5_prueba)

dia = pozos[(pozos["pozo"] == POZO) & (pozos["fecha"] == FECHA)]
assert len(dia) == 1 and dia.index[0] in X5_prueba.index
sd = explicador5(dia[cols])[0]
pred_dia = float(bosque5.predict(dia[cols])[0])
ej = pozos[(pozos["pozo"] == POZO) & (pozos["fecha"] == FECHA_EJ)].iloc[0]
f14 = pozos[(pozos["pozo"] == POZO) & (pozos["fecha"].str[:4] == FECHA[:4]) & (pozos["horas"] >= 24)]
ceros_fondo = int((crudo["p_fondo"] == 0).sum())
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
txt_fecha = lambda f: f"{int(f[8:10])} de {MESES[int(f[5:7]) - 1]} de {f[:4]}"

C = {
  "e5_n_csv": len(crudo), "e5_n_quitadas": len(crudo) - len(pozos), "e5_ceros_fondo": ceros_fondo,
  "e5_n_dias": len(pozos), "e5_n_pozos": int(pozos["pozo"].nunique()),
  "e5_n_entreno": len(X5_entreno), "e5_n_prueba": len(X5_prueba),
  "e5_anio0": pozos["fecha"].min()[:4], "e5_anio1": pozos["fecha"].max()[:4],
  "e5_mae": round(float(mean_absolute_error(y5_prueba, pr))), "e5_r2": round(float(r2_score(y5_prueba, pr)), 2),
  "e5_base": round(float(valores5.base_values[0])),
  "e5_imp1": imp.index[0], "e5_imp1_v": round(float(imp.iloc[0])), "e5_imp2": imp.index[1], "e5_imp2_v": round(float(imp.iloc[1])),
  "e5_imp_dp": round(float(imp["dp_choke"])), "e5_imp_pc": round(float(imp["p_cabeza"])),
  "e5_corr_pc_dp": round(float(pozos["p_cabeza"].corr(pozos["dp_choke"])), 2),
  "e5_pozo": POZO.replace("15/9-", ""), "e5_pozo_largo": POZO, "e5_fecha": txt_fecha(FECHA), "e5_fecha_iso": FECHA,
  "e5_dia_horas": round(float(dia["horas"].iloc[0]), 1), "e5_dia_real": round(float(dia["oil"].iloc[0])),
  "e5_dia_pred": round(pred_dia), "e5_dia_sh_horas": round(float(sd.values[cols.index("horas")])),
  "e5_f14_24h": round(float(f14["oil"].median())), "e5_fecha_ej": txt_fecha(FECHA_EJ),
}
# Puntos para el dibujo de la letra chica: p_cabeza contra dp_choke, una muestra fija de 700 días
mu = pozos.sample(700, random_state=0)
P5 = {"cols": cols, "corr": C["e5_corr_pc_dp"], "imp": {k: round(float(v)) for k, v in imp.items()},
      "dia": {"x": {c: round(float(dia[c].iloc[0]), 2) for c in cols}, "real": round(float(dia["oil"].iloc[0])),
              "pred": round(pred_dia), "base": round(float(sd.base_values)),
              "shap": {c: round(float(sd.values[j])) for j, c in enumerate(cols)}},
      "fila": {"pozo": POZO, "fecha": FECHA_EJ} | {c: round(float(ej[c]), 2) for c in cols + ["oil"]},
      "pc_dp": [[round(float(a), 1), round(float(b), 1)] for a, b in zip(mu["p_cabeza"], mu["dp_choke"])]}
coma = lambda v: (f"{v:,}".replace(",", " ").replace(".", ",").replace(" ", ".") if isinstance(v, float) else (f"{v:,}".replace(",", ".") if isinstance(v, int) and abs(v) >= 1000 else v))
open("fuentes/cifras_ej5.json", "w").write(json.dumps({k: (coma(v).replace("-", "−") if isinstance(v, (int, float)) and isinstance(coma(v), str) else coma(v)) for k, v in C.items()}, ensure_ascii=False, indent=1))
h = open("fuentes/hooks2b_ejercicio.js", encoding="utf-8").read()
h, n = re.subn(r"^const P5 = .*;$", lambda _: "const P5 = " + json.dumps(P5, ensure_ascii=False) + ";", h, count=1, flags=re.M)
assert n == 1, "falta la línea const P5 = ...; en hooks2b_ejercicio.js"
open("fuentes/hooks2b_ejercicio.js", "w", encoding="utf-8").write(h)
print(json.dumps(C, ensure_ascii=False, indent=1)); print(json.dumps(P5["dia"], ensure_ascii=False)); print(P5["fila"])
