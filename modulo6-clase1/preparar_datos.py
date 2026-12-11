"""
Machine Learning for Petroleum Engineers Using Python
Modulo 6 - Clase 1: arma datos/diabetes_pima.csv.

Fuente: "Pima Indians Diabetes", del Instituto Nacional de Diabetes y Enfermedades
Digestivas y Renales de Estados Unidos (Smith y otros, 1988). Se baja de OpenML
(conjunto "diabetes", versión 1), donde figura como de dominio público.
https://www.openml.org/d/37

Son 768 mujeres de 21 años o más. Cada fila es una paciente: ocho medidas de un
examen médico y si se le diagnosticó diabetes en los cinco años siguientes.
No se quita ni se corrige ninguna fila: solo se traducen los nombres de las columnas.

Uso:  python3 preparar_datos.py     (necesita pandas y scikit-learn)
"""

from pathlib import Path

from sklearn.datasets import fetch_openml

DATOS = Path(__file__).resolve().parent.parent / "datos"
NOMBRES = {"preg": "embarazos", "plas": "glucosa", "pres": "presion", "skin": "pliegue", "insu": "insulina",
           "mass": "imc", "pedi": "antecedentes", "age": "edad"}

T = fetch_openml(name="diabetes", version=1, as_frame=True).frame.rename(columns=NOMBRES)
T["diabetes"] = (T.pop("class") == "tested_positive").astype(int)
for c in ["embarazos", "glucosa", "presion", "pliegue", "insulina", "edad"]:
    T[c] = T[c].astype(int)
T.to_csv(DATOS / "diabetes_pima.csv", index=False)
print(T.shape, "| con diabetes:", int(T["diabetes"].sum()))
print(T.head().to_string())
print("ceros por columna:", (T == 0).sum().to_dict())
