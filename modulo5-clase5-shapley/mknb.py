"""Cuaderno de la clase de interpretabilidad con valores de Shapley (Módulo 5, clase 5).
BLOQUES tiene el código que también aparece en las láminas ({{codigo:s/CLAVE}}).
Uso: python mknb.py [ruta/resuelto.ipynb]"""

BLOQUES = {
"0": '''# Cargamos las mezclas de concreto
import pandas as pd
URL = "https://raw.githubusercontent.com/cmosquerat/slb-diplomado/main/datos/concreto_resistencia.csv"
mezclas = pd.read_csv(URL)
mezclas.head()''',

"1": '''from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
X = mezclas.drop(columns="resistencia")   # los 7 ingredientes y la edad
y = mezclas["resistencia"]                # lo que queremos predecir, en MPa
# 80 % para entrenar y 20 % para probar, siempre la misma partición
X_entreno, X_prueba, y_entreno, y_prueba = train_test_split(X, y, test_size=0.2, random_state=0)
bosque = RandomForestRegressor(n_estimators=300, random_state=0)
bosque.fit(X_entreno, y_entreno)''',

"2": '''import shap
explicador = shap.TreeExplainer(bosque)   # sabe recorrer los árboles del bosque
valores = explicador(X_prueba)            # un valor de Shapley por mezcla y por columna
shap.plots.waterfall(valores[0])          # la cascada de la primera mezcla de prueba''',

"3": '''shap.plots.bar(valores)        # promedio del tamaño de los valores, por columna
shap.plots.beeswarm(valores)   # cada punto es una mezcla''',

"4": '''shap.plots.scatter(valores[:, "edad"])   # el aporte de la edad en cada mezcla''',

"e1": '''from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
recta = LinearRegression().fit(X_entreno, y_entreno)   # la recta, con las mismas mezclas
# error medio de cada modelo en las mezclas de prueba
print("Regresión lineal:", round(mean_absolute_error(y_prueba, recta.predict(X_prueba)), 2), "MPa")
print("Bosque aleatorio:", round(mean_absolute_error(y_prueba, bosque.predict(X_prueba)), 2), "MPa")''',

"e2": '''i = list(X_prueba.index).index(521)   # dónde quedó la fila 521 dentro de X_prueba
print("Predicción:", round(float(valores[i].base_values + valores[i].values.sum()), 1), "MPa")   # base + aportes
shap.plots.waterfall(valores[i])''',

"e3": '''# tamaño promedio de los valores de Shapley de cada columna, sin importar el signo
importancia = pd.Series(abs(valores.values).mean(axis=0), index=X.columns)
importancia.sort_values(ascending=False).round(1)''',

"e4": '''# el aporte de la edad en cada mezcla de prueba, promediado por días de curado
por_edad = pd.DataFrame({"edad": X_prueba["edad"], "aporte": valores[:, "edad"].values})
por_edad.groupby("edad")["aporte"].mean().round(1)''',

"5": '''# Cargamos la operación diaria de los pozos del campo Volve
URL5 = "https://raw.githubusercontent.com/cmosquerat/slb-diplomado/main/datos/operacion_pozos_volve.csv"
pozos = pd.read_csv(URL5)
# presión en 0: ese día el sensor no midió. Quitamos esas filas
pozos = pozos[(pozos["p_fondo"] > 0) & (pozos["p_cabeza"] > 0)]
X5 = pozos[["horas", "p_fondo", "p_cabeza", "t_cabeza", "choke", "dp_choke"]]
y5 = pozos["oil"]   # el petróleo del día, en Sm³
X5_entreno, X5_prueba, y5_entreno, y5_prueba = train_test_split(X5, y5, test_size=0.2, random_state=0)
print("Días con datos:", len(pozos))
pozos.head()''',

"e5": '''bosque5 = RandomForestRegressor(n_estimators=100, random_state=0)   # 100 árboles: más rápido
bosque5.fit(X5_entreno, y5_entreno)
explicador5 = shap.TreeExplainer(bosque5)
valores5 = explicador5(X5_prueba)                     # tarda unos segundos
importancia5 = pd.Series(abs(valores5.values).mean(axis=0), index=X5.columns)
print(importancia5.sort_values(ascending=False).round(0))
# el día que el F-14 dio poco: se busca por pozo y fecha
dia = pozos[(pozos["pozo"] == "15/9-F-14") & (pozos["fecha"] == "2011-07-07")]
print("Real:", round(dia["oil"].iloc[0]), "· Predicción:", round(bosque5.predict(dia[X5.columns])[0]))
shap.plots.waterfall(explicador5(dia[X5.columns])[0])''',

"e6": '''import gradio as gr
import matplotlib.pyplot as plt

def explicar(cemento, escoria, ceniza, agua, aditivo, grava, arena, edad):
    mezcla = pd.DataFrame([[cemento, escoria, ceniza, agua, aditivo, grava, arena, edad]], columns=X.columns)
    prediccion = bosque.predict(mezcla)[0]
    plt.close("all")                                          # borra la cascada anterior
    shap.plots.waterfall(explicador(mezcla)[0], show=False)   # dibuja la cascada sin mostrarla
    return f"{prediccion:.1f} MPa", plt.gcf()

# un control deslizante por columna, que arranca en la mezcla de la fila 496
entradas = [gr.Slider(float(X[c].min()), float(X[c].max()), value=float(X.loc[496, c]), label=c) for c in X.columns]
tablero = gr.Interface(explicar, entradas, [gr.Textbox(label="Resistencia predicha"), gr.Plot(label="Por qué")])
tablero.launch(share=True)''',
}


# ============================================================ CONSTRUIR ===
import json
import sys

NOMBRE = "Modulo5_Clase5_Interpretabilidad_Shapley.ipynb"
COLAB = ("https://colab.research.google.com/github/cmosquerat/slb-diplomado/blob/main/"
         "modulo5-clase5-shapley/" + NOMBRE)
clase, resuelto = [], []   # celdas del cuaderno y de la copia resuelta


def _lineas(texto):
    ls = texto.strip("\n").split("\n")
    return [l + "\n" for l in ls[:-1]] + ls[-1:]


def _celda(tipo, texto):
    c = {"cell_type": tipo, "metadata": {}, "source": _lineas(texto)}
    if tipo == "code":
        c.update(execution_count=None, outputs=[])
    return c


def md(texto):
    for c in (clase, resuelto):
        c.append(_celda("markdown", texto))


def code(texto):
    for c in (clase, resuelto):
        c.append(_celda("code", texto))


def ejercicio(n, pregunta, pista, solucion):
    """La pregunta, una pista con la idea y una celda vacía (en la copia, resuelta)."""
    md(f"### ✏️ Ejercicio {n}\n\n{pregunta.strip()}\n\n*Pista:* {pista.strip()}")
    clase.append(_celda("code", "# Escribe aquí tu código\n"))
    resuelto.append(_celda("code", solucion))


def construir():
    # ============================================================ PORTADA ===
    md(f"""
# Módulo 5 · Clase 5 — ¿Por qué el modelo dijo eso? Interpretabilidad con valores de Shapley

**Machine Learning for Petroleum Engineers Using Python** · SLB Ecuador / UDLA

[![Abrir en Colab](https://colab.research.google.com/assets/colab-badge.svg)]({COLAB})

---

Un modelo puede predecir bien y aun así no decirte por qué. Hoy entrenas un bosque aleatorio
con 1.030 mezclas de concreto y usas los valores de Shapley para ver cuánto aporta cada
ingrediente a cada predicción. Primero en una sola mezcla, después en todas. Terminas con un
tablero en Gradio donde mueves la mezcla y ves la resistencia y su explicación.

Cada ejercicio tiene una celda vacía. Puedes escribir el código o pedírselo a Gemini en Colab,
pero revisa que el resultado tenga sentido antes de responder.
""")
    md("""
Ejecuta esta celda al empezar. Instala SHAP y Gradio, y tarda unos segundos.
""")
    code("""
# Instalamos las dos librerías de hoy
%pip install -q shap gradio
""")

    # ================================================================== 0 ===
    md("""
## 0 · Cargar los datos

Son 1.030 mezclas de concreto medidas en laboratorio. Cada fila es una mezcla: cuánto lleva de
cada ingrediente, cuántos días curó y qué resistencia a la compresión alcanzó.

| Columna | Qué es | Unidad |
|---|---|---|
| cemento | cemento | kg por m³ |
| escoria | escoria de alto horno | kg por m³ |
| ceniza | ceniza volante | kg por m³ |
| agua | agua | kg por m³ |
| aditivo | superplastificante | kg por m³ |
| grava | agregado grueso | kg por m³ |
| arena | agregado fino | kg por m³ |
| edad | días de curado | días |
| resistencia | resistencia a la compresión | MPa |
""")
    code(BLOQUES["0"])

    # ================================================================== 1 ===
    md("""
## 1 · El modelo

Un bosque aleatorio de 300 árboles. Aprende con el 80 % de las mezclas y lo probamos con el
20 % que no vio. Shapley lo vamos a usar sobre este modelo.
""")
    code(BLOQUES["1"])
    ejercicio(1, """
**¿Cuánto mejor predice el bosque que una recta?** Da el error medio, en MPa, de una regresión
lineal y del bosque en las mezclas de prueba.
""", """
El error absoluto medio dice cuántos MPa se equivoca un modelo en promedio. Los dos modelos
tienen que aprender y probarse con las mismas mezclas de la sección 1.
""", BLOQUES["e1"])

    # ================================================================== 2 ===
    md("""
## 2 · Shapley de una mezcla

El explicador reparte la predicción de cada mezcla entre sus columnas. La cascada se lee así:

- Abajo está `E[f(X)]`, el valor base: la resistencia promedio que predice el modelo.
- Cada barra es una columna. Las rojas empujan la predicción hacia arriba y las azules hacia abajo.
- La base más todas las barras da `f(x)`, arriba: la predicción de esa mezcla.
""")
    code(BLOQUES["2"])
    ejercicio(2, """
**¿Por qué la mezcla de la fila 521 da tan poca resistencia?** Di cuánto predice el modelo y qué
columna la baja más.
""", """
La fila 521 quedó entre las mezclas de prueba, pero no en la posición 521. Su cascada se lee
igual que la de la sección 2.
""", BLOQUES["e2"])

    # ================================================================== 3 ===
    md("""
## 3 · Lo que usa el modelo

Ahora miramos todas las mezclas de prueba a la vez. El gráfico de barras dice cuánto pesa cada
columna en promedio. En el de abejas cada punto es una mezcla: el color es el valor de la columna
(rojo alto, azul bajo) y la posición es cuánto empujó la predicción.
""")
    code(BLOQUES["3"])
    ejercicio(3, """
**¿En qué se fija el modelo?** Di las tres columnas que más pesan y hacia dónde empuja cada una
cuando su valor es alto.
""", """
El peso de una columna es el tamaño de sus valores de Shapley, sin importar el signo. Hacia dónde
empuja se ve en el gráfico de abejas de la sección 3.
""", BLOQUES["e3"])

    # ================================================================== 4 ===
    md("""
## 4 · Dependencia

El gráfico de dependencia pone una sola columna: en el eje horizontal su valor y en el vertical
cuánto aportó en cada mezcla. Así se ve la forma del efecto, no solo su tamaño.
""")
    code(BLOQUES["4"])
    ejercicio(4, """
**¿Desde cuántos días de curado ya casi no se gana resistencia?**
""", """
Las mezclas se curan a unas pocas edades fijas. Compara el aporte promedio de la edad en cada una
y busca dónde deja de subir.
""", BLOQUES["e4"])

    # ================================================================== 5 ===
    md("""
## 5 · Ahora tú: Shapley con otro conjunto de datos

Lo mismo de las mezclas, ahora con pozos de petróleo. Equinor publicó en 2018 los datos del campo
Volve, en el mar del Norte. Cada fila es un pozo en un día: cómo estaba operando y cuánto petróleo dio.

| Columna | Qué es | Unidad |
|---|---|---|
| pozo, fecha | qué pozo y qué día | |
| horas | horas que el pozo estuvo abierto ese día | h |
| p_fondo | presión abajo, cerca de la roca que tiene el petróleo | bar |
| p_cabeza | presión arriba, en la cabeza del pozo | bar |
| t_cabeza | temperatura del fluido en la cabeza del pozo | °C |
| choke | cuánto está abierta la válvula que regula el flujo | % |
| dp_choke | cuánta presión se pierde al pasar por esa válvula | bar |
| oil | petróleo producido ese día (1 Sm³ ≈ 6,3 barriles) | Sm³ |

Una presión en 0 no es real: ese día el sensor no midió. La celda quita esas filas.
""")
    code(BLOQUES["5"])
    ejercicio(5, """
**¿En qué se fija el modelo para predecir el petróleo de un día, y por qué el 7 de julio de 2011
el pozo F-14 dio tan poco?** Usa un bosque de 100 árboles con `random_state=0`, así tus cifras
coinciden con las de la lámina.
""", """
Es lo mismo que hiciste con las mezclas, con otra tabla. Para el día, busca su fila por pozo y
fecha y pásasela al explicador como si fuera una mezcla.
""", BLOQUES["e5"])
    md("""
**La letra chica.** Shapley explica al modelo, no al pozo. La temperatura en cabeza pesa mucho,
pero calentar la cabeza no da más petróleo: el petróleo que sube rápido es el que la calienta.
Y si dos columnas se mueven juntas, como `p_cabeza` y `dp_choke`, el modelo puede darle el
crédito a cualquiera de las dos.
""")

    # ================================================================== 6 ===
    md("""
## 6 · Tu tablero
""")
    ejercicio(6, """
**Hazlo en Gradio.** Un tablero donde el ingeniero mueve cada ingrediente y la edad, y ve la
resistencia predicha y la cascada de Shapley de esa mezcla. Lánzalo con `share=True` y comparte
el enlace.
""", """
Necesitas una función que reciba la mezcla y devuelva dos cosas: la predicción y la cascada como
figura. La cascada se arma igual que en la sección 2.
""", BLOQUES["e6"])


# ============================================================== ESCRIBIR ===
def _cuaderno(celdas):
    return {"cells": celdas,
            "metadata": {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
                         "language_info": {"name": "python"}, "colab": {"provenance": []}},
            "nbformat": 4, "nbformat_minor": 5}


def _escribir(celdas, ruta):
    for i, c in enumerate(celdas):
        c["id"] = f"c{i:03d}"
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(_cuaderno(celdas), f, ensure_ascii=False, indent=1)
        f.write("\n")


if __name__ == "__main__":
    construir()
    _escribir(clase, NOMBRE)
    print(f"escrito {NOMBRE}: {len(clase)} celdas")
    if len(sys.argv) > 1:
        _escribir(resuelto, sys.argv[1])
        print(f"escrita la copia resuelta en {sys.argv[1]}")
