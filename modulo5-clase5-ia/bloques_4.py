"""Bloque 4: el modelo también mira imágenes. Cartas dinamométricas de bombeo mecánico (inventadas)."""
BLOQUES = {
"4.1": '''import urllib.request, os
import pandas as pd

# Baja las 24 cartas de la clase (unos 600 kB) a la carpeta "cartas"
base = "https://raw.githubusercontent.com/cmosquerat/slb-diplomado/main/datos/cartas_dinamometricas/"
os.makedirs("cartas", exist_ok=True)
urllib.request.urlretrieve(base + "etiquetas.csv", "cartas/etiquetas.csv")
cartas = pd.read_csv("cartas/etiquetas.csv")         # archivo y clase: la respuesta correcta
for archivo in cartas.archivo:
    urllib.request.urlretrieve(base + archivo, "cartas/" + archivo)

print(len(cartas), "cartas")
print(cartas.clase.value_counts())''',
"4.2": '''import json

def mirar(ruta, instruccion):
    """Manda una imagen y una instrucción juntas. Devuelve la respuesta como diccionario."""
    imagen = types.Part.from_bytes(data=open(ruta, "rb").read(), mime_type="image/png")   # la imagen, en bytes
    config = types.GenerateContentConfig(response_mime_type="application/json")          # pide JSON
    for intento in range(5):
        try:
            r = cliente.models.generate_content(model="gemini-3.5-flash-lite",
                                                contents=[imagen, instruccion], config=config)
            respuesta = json.loads(r.text)
            if isinstance(respuesta, list):     # a veces responde una lista con un solo diccionario
                respuesta = respuesta[0]
            return respuesta
        except Exception as error:      # si Google está ocupado, espera y reintenta
            ultimo = error
            time.sleep(2 ** intento)
    raise ultimo

# Una carta y una instrucción
print(mirar("cartas/carta_01.png", 'Describe la figura en una frase. JSON: {"descripcion": "..."}'))''',
"e13": '''solo_nombres = """La imagen es una carta dinamométrica de una bomba de varillas.
Clasifícala en: normal, golpe de fluido, interferencia de gas, fuga en la válvula viajera.
Responde solo con JSON: {"clase": "..."}"""

con_formas = """Eres ingeniero de producción. La imagen es una carta dinamométrica: la carga en la varilla
(eje vertical) contra la posición (eje horizontal) en un ciclo. La figura sube por la izquierda,
va a la derecha por arriba (subida), baja por la derecha y vuelve por abajo (bajada).
Escoge una clase por la forma:
- normal: casi un rectángulo o paralelogramo, con sus cuatro esquinas.
- golpe de fluido: falta la esquina de abajo a la derecha. En la bajada la carga sigue alta
  un buen trecho y después cae de golpe, en una línea casi vertical.
- interferencia de gas: en la bajada la carga cae poco a poco, en una curva suave
  que empieza en la esquina de arriba a la derecha.
- fuga en la válvula viajera: la subida es lenta y el techo es redondo, como una cúpula;
  la carga empieza a bajar antes de llegar a la derecha.
- no se puede saber: la figura no se parece a ninguna de las anteriores.
Responde solo con JSON: {"clase": "..."}"""

for nombre, instruccion in [("solo nombres", solo_nombres), ("con formas", con_formas)]:
    cartas[nombre] = [mirar("cartas/" + a, instruccion)["clase"] for a in cartas.archivo]   # 24 llamadas
    print(nombre, "acierta", (cartas[nombre] == cartas.clase).sum(), "de 24")

# Dónde se equivoca: filas = la clase real, columnas = lo que dijo el modelo
print(pd.crosstab(cartas.clase, cartas["solo nombres"]))
print(pd.crosstab(cartas.clase, cartas["con formas"]))''',
}

CELDAS = [
  ("md", "## 4. El modelo también mira imágenes\n\nUn modelo **multimodal** recibe texto e imágenes en la misma pregunta. Le mandas una imagen y una instrucción juntas, y la respuesta es texto, igual que antes.\n\nVas a usar 24 **cartas dinamométricas** de bombeo mecánico: la carga en la varilla contra la posición, durante un ciclo de la bomba. La forma de la figura dice qué le pasa a la bomba.\n\n**Las cartas son inventadas.** Las dibujamos con Python a partir de las formas de libro de texto de cuatro casos (normal, golpe de fluido, interferencia de gas y fuga en la válvula viajera), seis de cada uno, con ruido y variaciones de carrera y de carga. La clase de cada carta la pusimos nosotros al dibujarla. El código que las dibuja está en `modulo5-clase5-ia/preparar_cartas.py`."),
  ("code", "4.1"),
  ("md", "### 4.2 Una imagen y una instrucción, juntas\n\n`types.Part.from_bytes` convierte la imagen en algo que el modelo puede recibir. `mirar` la manda en una lista junto con la instrucción y pide la respuesta en JSON."),
  ("code", "4.2"),
  ("ejercicio", 13,
   "Mini proyecto · ¿Qué le pasa a cada bomba? Clasifica las 24 cartas con dos instrucciones: una que solo nombra las cuatro clases y otra que describe la forma de cada clase y deja responder *no se puede saber*. ¿Cuántas acierta cada una de 24 y qué clases confunde la primera?",
   "Describe la forma con palabras de lo que se ve: qué esquina falta, si la caída es de golpe o en curva, si el techo es plano o redondo.",
   "e13"),
]
