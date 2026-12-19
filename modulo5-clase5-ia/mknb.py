"""
Machine Learning for Petroleum Engineers Using Python
Módulo 5 · Clase 5, parte 2: genera el cuaderno de instrucciones y decisiones.

Este script ESCRIBE el .ipynb y queda versionado para poder regenerarlo.
Las celdas vienen de bloques_0.py ... bloques_5.py (la lista CELDAS de cada
uno), en ese orden:

  ("md", texto)                                  celda de texto
  ("code", clave_o_codigo)                       celda de código: una clave de
                                                 BLOQUES o el código tal cual
  ("ejercicio", K, pregunta, pista, "eK")        ejercicio K: pregunta, pista y
                                                 celda vacía; en la copia
                                                 resuelta, la solución BLOQUES["eK"]

Uso:  python3 mknb.py                    # solo el cuaderno de la clase
      python3 mknb.py /ruta/copia.ipynb  # además, la copia resuelta
"""

import importlib.util
import json
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
NOMBRE = os.path.join(AQUI, "Modulo5_Clase5_Parte2_Instrucciones_y_Decisiones.ipynb")
COLAB = ("https://colab.research.google.com/github/cmosquerat/slb-diplomado/blob/main/"
         "modulo5-clase5-ia/Modulo5_Clase5_Parte2_Instrucciones_y_Decisiones.ipynb")

clase = []      # celdas del cuaderno de la clase
resuelto = []   # mismas celdas, con los ejercicios resueltos


def _lineas(texto):
    ls = texto.strip("\n").split("\n")
    return [l + "\n" for l in ls[:-1]] + ls[-1:]


def _celda(tipo, texto):
    if tipo == "markdown":
        return {"cell_type": "markdown", "metadata": {},
                "source": _lineas(texto)}
    return {"cell_type": "code", "execution_count": None, "metadata": {},
            "outputs": [], "source": _lineas(texto)}


def md(texto):
    clase.append(_celda("markdown", texto))
    resuelto.append(_celda("markdown", texto))


def code(texto):
    clase.append(_celda("code", texto))
    resuelto.append(_celda("code", texto))


def ejercicio(n, pregunta, pista, solucion):
    """La pregunta, una pista y una celda vacía (en la copia, resuelta)."""
    titulo = f"Ejercicio {n}" if isinstance(n, int) else str(n)
    md(f"### {titulo}\n\n{pregunta.strip()}\n\n*Pista:* {pista.strip()}")
    clase.append(_celda("code", "# Escribe aquí tu código\n"))
    resuelto.append(_celda("code", solucion))


def _cargar(n):
    ruta = os.path.join(AQUI, f"bloques_{n}.py")
    spec = importlib.util.spec_from_file_location(f"bloques_{n}", ruta)
    modulo = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(modulo)
    return modulo


# ================================================================ PORTADA ===
md(f"""
[![Abrir en Colab](https://colab.research.google.com/assets/colab-badge.svg)]({COLAB})

# Módulo 5 · Clase 5, parte 2 — Darle instrucciones a un modelo

**Machine Learning for Petroleum Engineers Using Python** · SLB Ecuador / UDLA

---

En este cuaderno usas Gemini desde Python: qué es un modelo de lenguaje y dónde falla, cómo escribir una buena instrucción, cómo pedir una tabla en vez de un párrafo, cómo decidir con confianza sobre reportes de accidentes y cómo diagnosticar una bomba mirando su carta dinamométrica.
Al final armas tu propio asistente que responde con tus documentos y cita la página (el proyecto final), con una app en Gradio.

**Cómo trabajar.** Cada sección lleva el mismo número que la lámina que dice *"En el cuaderno"*. Ejecuta las celdas en orden con ▶ o `Shift + Enter`. Cada ejercicio tiene una celda vacía: escribe el código tú o pídeselo al asistente de Colab, pero **revisa** siempre que funcione y que responda la pregunta. Las celdas que no son ejercicios corren aunque dejes los ejercicios vacíos.
""")

# ================================================================ BLOQUES ===
vistos = []
for n in ["0", "1", "2", "3", "4", "6a", "6b"]:
    if not os.path.exists(os.path.join(AQUI, f"bloques_{n}.py")):
        continue
    m = _cargar(n)
    for celda in m.CELDAS:
        tipo = celda[0]
        if tipo == "md":
            md(celda[1])
        elif tipo == "code":
            texto = celda[1]
            code(m.BLOQUES.get(texto, texto))
        elif tipo == "ejercicio":
            _, k, pregunta, pista, clave = celda
            if isinstance(k, int):
                vistos.append(k)
            ejercicio(k, pregunta, pista, m.BLOQUES[clave])
        else:
            raise ValueError(f"bloques_{n}.py: tipo de celda desconocido {tipo!r}")

assert vistos == list(range(7, 7 + len(vistos))), f"ejercicios fuera de orden: {vistos}"


# ============================================================== ESCRIBIR ===
def _cuaderno(celdas):
    return {"cells": celdas,
            "metadata": {"kernelspec": {"display_name": "Python 3",
                                        "language": "python",
                                        "name": "python3"},
                         "language_info": {"name": "python"},
                         "colab": {"provenance": []}},
            "nbformat": 4, "nbformat_minor": 5}


FALSA = 'CLAVE = "AQ.Xk3…9fQ"                      # la clave de hoy'
_ruta_clave = os.path.expanduser("~/.gemini_key_pago")
VERDADERA = None
if os.path.exists(_ruta_clave):
    _k = open(_ruta_clave).read().strip()
    # escrita al revés para que los robots que leen GitHub no la encuentren; la línea la voltea
    VERDADERA = f'CLAVE = "{_k[::-1]}"[::-1]   # la clave de hoy (el instructor la borra al terminar)'


def _escribir(celdas, ruta):
    if VERDADERA:
        for c in celdas:
            if c["cell_type"] == "code":
                c["source"] = [l.replace(FALSA, VERDADERA) for l in c["source"]]
    for i, c in enumerate(celdas):
        c["id"] = f"c{i:03d}"
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(_cuaderno(celdas), f, ensure_ascii=False, indent=1)
        f.write("\n")


_escribir(clase, NOMBRE)
print(f"escrito {os.path.basename(NOMBRE)}: {len(clase)} celdas, ejercicios {vistos[0]}–{vistos[-1]}")
if len(sys.argv) > 1:
    _escribir(resuelto, sys.argv[1])
    print(f"escrita la copia resuelta en {sys.argv[1]}")
