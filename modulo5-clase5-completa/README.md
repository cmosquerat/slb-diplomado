# Módulo 5 · Clase 5 — Shapley y modelos de lenguaje

**Machine Learning for Petroleum Engineers Using Python** · SLB Ecuador / UDLA · 19 de diciembre de 2026 · 4 horas

Todo el material de la clase, en dos mitades.

| | Tema | Ejercicios | Cuaderno |
|---|---|---|---|
| Primera mitad | ¿Por qué el modelo dijo eso? Interpretabilidad con valores de Shapley, sobre 1.030 mezclas de concreto, y un tablero en Gradio | 1 a 6 | [Parte 1 en Colab](https://colab.research.google.com/github/cmosquerat/slb-diplomado/blob/main/modulo5-clase5-completa/Modulo5_Clase5_Parte1_Interpretabilidad_Shapley.ipynb) |
| Segunda mitad | Qué es un modelo de lenguaje, instrucciones, decidir con confianza, diagnosticar bombas con cartas dinamométricas, y el proyecto final: un asistente que responde con tus documentos y cita la página | 7 a 13 y el proyecto | [Parte 2 en Colab](https://colab.research.google.com/github/cmosquerat/slb-diplomado/blob/main/modulo5-clase5-completa/Modulo5_Clase5_Parte2_Modelos_de_Lenguaje.ipynb) |

- `presentacion.html`: las dos mitades en una sola presentación, con un descanso en la mitad. Se abre en el navegador; se avanza con las flechas.
- Los datos se leen desde `datos/` en GitHub: `concreto_resistencia.csv`, `operacion_pozos_volve.csv` (si el ejercicio 5 lo usa), `accidentes_petroleros.csv` (relatos traducidos al español), `cartas_dinamometricas/` (inventadas) y `manuales_petroleo/` (con sus fuentes en `FUENTES.md`).
- La clave de Gemini de la segunda mitad es la del instructor y se elimina al terminar la clase. En sus proyectos, la clave va en los Secretos de Colab.
- Las fuentes de las láminas y los cuadernos están en `modulo5-clase5-shapley/` y `modulo5-clase5-ia/`. Para rearmar este paquete: `PY=/ruta/al/python bash modulo5-clase5-completa/armar.sh`.
