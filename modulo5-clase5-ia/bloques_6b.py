"""Parte 6b: así se construye un asistente que responde con documentos (RAG), las herramientas y el proyecto."""
BLOQUES = {
"6b.1": '''# Los 5 manuales de la clase (públicos). Si traes tus PDF, igual córrela: son el respaldo
import os, urllib.request
URL = "https://raw.githubusercontent.com/cmosquerat/slb-diplomado/main/datos/manuales_petroleo/"
MANUALES = ["reglamento_ambiental_hidrocarburos_ecuador.pdf", "seguridad_limpieza_derrames_petroleo.pdf",
            "alerta_retroceso_llama_baterias_tanques.pdf", "silice_fracturacion_hidraulica.pdf",
            "sulfuro_de_hidrogeno_h2s.pdf"]
os.makedirs("manuales", exist_ok=True)
for nombre in MANUALES:
    urllib.request.urlretrieve(URL + nombre, "manuales/" + nombre)
rutas = ["manuales/" + nombre for nombre in MANUALES]
print(len(rutas), "manuales descargados")''',
"6b.2": '''from pypdf import PdfReader

def leer_pdfs(rutas, palabras_por_trozo=200):
    """Parte los PDF (o .txt) en trozos de unas 200 palabras, cada uno con su documento y su página."""
    trozos = []
    for ruta in rutas:
        if ruta.endswith(".txt"):
            paginas = [open(ruta, encoding="utf-8").read()]          # un .txt cuenta como una sola página
        else:
            paginas = [p.extract_text() or "" for p in PdfReader(ruta).pages]
        for numero, texto in enumerate(paginas, start=1):
            palabras = texto.split()                                   # quita saltos de línea y espacios de más
            for i in range(0, len(palabras), palabras_por_trozo):
                trozos.append({"documento": os.path.basename(ruta), "pagina": numero,
                               "texto": " ".join(palabras[i:i + palabras_por_trozo])})
    return trozos

trozos = leer_pdfs(rutas)
print(len(trozos), "trozos")
print(trozos[20])''',
"6b.3": '''import numpy as np, time
MODELO_VECTORES = "gemini-embedding-001"

def vectores(textos, uso):
    """Convierte textos en vectores, de 100 en 100 (lo máximo que acepta un pedido)."""
    lista = []
    for i in range(0, len(textos), 100):
        for intento in range(5):
            try:
                r = cliente.models.embed_content(model=MODELO_VECTORES, contents=textos[i:i + 100],
                                                 config=types.EmbedContentConfig(task_type=uso))
                break
            except Exception:                  # si Google dice "muy rápido", espera y reintenta
                time.sleep(2 ** intento)
        lista += [e.values for e in r.embeddings]
    v = np.array(lista)
    return v / np.linalg.norm(v, axis=1, keepdims=True)   # todos de largo 1: el parecido queda entre -1 y 1

def preparar(trozos):
    """Un vector por trozo. Se hace una sola vez por grupo de documentos."""
    return vectores([t["texto"] for t in trozos], "RETRIEVAL_DOCUMENT")

matriz = preparar(trozos)
print(matriz.shape)       # (trozos, números por vector)''',
"6b.4": '''def buscar(pregunta, k=4):
    """Los k trozos más parecidos a la pregunta, con su parecido (1 = igual)."""
    p = vectores([pregunta], "RETRIEVAL_QUERY")[0]
    parecidos = matriz @ p                              # el parecido de la pregunta con cada trozo
    mejores = np.argsort(parecidos)[::-1][:k]           # los k más altos
    return [dict(trozos[i], parecido=round(float(parecidos[i]), 2)) for i in mejores]

for t in buscar("¿Qué volumen debe tener el cubeto alrededor de un tanque de crudo?", k=3):
    print(t["documento"], "· p.", t["pagina"], "· parecido", t["parecido"])''',
"6b.5": '''REGLAS = """Respondes preguntas usando solo los fragmentos de documentos que te paso.
- No agregues nada que no esté en los fragmentos.
- Después de cada dato, cita el documento y la página así: (documento, p. N).
- Si los fragmentos no tienen la respuesta, di solo: No encontré eso en los documentos.
- Responde en español, corto y claro."""

def responder(pregunta, k=4):
    """Busca los trozos, se los pasa al modelo con la pregunta y devuelve la respuesta y las fuentes."""
    encontrados = buscar(pregunta, k)
    contexto = "\\n\\n".join(f"[{t['documento']}, p. {t['pagina']}]\\n{t['texto']}" for t in encontrados)
    respuesta = preguntar(f"Fragmentos:\\n{contexto}\\n\\nPregunta: {pregunta}", instrucciones=REGLAS, temperature=0)
    fuentes = "\\n".join(f"{t['documento']} · p. {t['pagina']} · parecido {t['parecido']}" for t in encontrados)
    return respuesta, fuentes

respuesta, fuentes = responder("¿Qué volumen debe tener el cubeto alrededor de un tanque de crudo?")
print(respuesta)
print(fuentes)''',
"6b.6": '''import gradio as gr

def cargar(archivos):
    """Lee los PDF que subes en la app y los prepara. Reemplaza a los documentos anteriores."""
    global trozos, matriz
    trozos = leer_pdfs(archivos)
    matriz = preparar(trozos)
    return f"Listo: {len(archivos)} documentos, {len(trozos)} trozos"

with gr.Blocks(title="Mi asistente") as app:
    gr.Markdown("## Pregúntale a tus documentos")
    archivos = gr.File(label="Sube tus PDF", file_count="multiple", file_types=[".pdf", ".txt"], type="filepath")
    estado = gr.Textbox(label="Documentos", value=f"Cargados: {len(trozos)} trozos")
    pregunta = gr.Textbox(label="Tu pregunta")
    boton = gr.Button("Responder")
    respuesta = gr.Textbox(label="Respuesta", lines=5)
    fuentes = gr.Textbox(label="De dónde lo sacó", lines=4)
    archivos.upload(cargar, archivos, estado)
    boton.click(responder, pregunta, [respuesta, fuentes])

app.launch(share=True)''',
}
BLOQUES.update({
"t1": '''import pandas as pd
# Con tus documentos: súbelos con la carpeta de la izquierda y pon aquí sus nombres
# rutas = ["procedimiento_izaje.pdf", "plan_de_emergencia.pdf"]
trozos = leer_pdfs(rutas)
matriz = preparar(trozos)
print(len(trozos), "trozos de", len(rutas), "documentos")
print(pd.Series([t["documento"] for t in trozos]).value_counts())''',
"t2": '''# Tres preguntas cuya respuesta ya conoces, con la página donde está
prueba = [("¿Qué volumen debe tener el cubeto alrededor de un tanque de crudo?", 8),
          ("¿A qué distancia de una línea de alcantarillado debe ir una tubería enterrada?", 38),
          ("¿Cuál es el límite de TPH en un efluente que se descarga en tierra?", 59)]
for pregunta, pagina in prueba:
    respuesta, fuentes = responder(pregunta)
    print(pregunta, "· la respuesta está en la p.", pagina)
    print("  ", respuesta, "\\n")''',
"t3": '''with gr.Blocks(title="Manuales HSE") as app:
    gr.Markdown("## Asistente de manuales HSE\\nResponde con 5 manuales públicos y dice en qué página lo vio.")
    pregunta = gr.Textbox(label="Tu pregunta")
    boton = gr.Button("Responder")
    respuesta = gr.Textbox(label="Respuesta", lines=5)
    fuentes = gr.Textbox(label="De dónde lo sacó", lines=4)
    gr.Examples(["¿Qué volumen debe tener el cubeto alrededor de un tanque de crudo?",
                 "¿Qué hago para evitar un golpe de calor en la limpieza de un derrame?"], pregunta)
    boton.click(responder, pregunta, [respuesta, fuentes])

app.launch(share=True)''',
"t4": '''UMBRAL = 0.70     # medido: las preguntas de los manuales pasan de 0,73; las de otros temas no llegan a 0,67

def responder_seguro(pregunta):
    """Si nada se parece lo suficiente, no le pregunta al modelo. Siempre muestra los trozos que encontró."""
    encontrados = buscar(pregunta)
    tabla = pd.DataFrame(encontrados)[["documento", "pagina", "parecido", "texto"]]
    if encontrados[0]["parecido"] < UMBRAL:
        return "No hay nada parecido en los documentos. Prueba con otras palabras.", tabla
    respuesta, fuentes = responder(pregunta)
    return respuesta, tabla

with gr.Blocks(title="Manuales HSE") as app:
    gr.Markdown("## Asistente de manuales HSE")
    pregunta = gr.Textbox(label="Tu pregunta")
    boton = gr.Button("Responder")
    respuesta = gr.Textbox(label="Respuesta", lines=5)
    trozos_vistos = gr.Dataframe(label="Los trozos que encontró", wrap=True)
    boton.click(responder_seguro, pregunta, [respuesta, trozos_vistos])

app.launch(share=True)''',
"t5": '''app.launch(share=True)     # copia el enlace que termina en gradio.live y mándalo al chat''',
})
CELDAS = [
  ("md", "## 6b. Un asistente que responde con tus documentos\n\nUn modelo solo sabe lo que leyó al entrenarse: no conoce tus procedimientos ni tus manuales. Con **RAG** se arma en cuatro piezas:\n\n1. **Leer y partir** los documentos en trozos, cada uno con su página.\n2. **Convertir** cada trozo en un vector.\n3. **Buscar** los trozos más cercanos a la pregunta.\n4. **Responder** solo con esos trozos y citar documento y página, o decir que no lo encontró.\n\nLas celdas de esta sección son tus herramientas. No tienes que entender cada línea: córrelas en orden y úsalas."),
  ("code", "%pip install -q pypdf gradio"),
  ("md", "### 6b.1 · Los manuales de respaldo\n\nCinco documentos públicos de Ecuador y de OSHA. Si traes tus propios documentos, igual corre esta celda."),
  ("code", "6b.1"),
  ("md", "### 6b.2 · `leer_pdfs`: de PDF a trozos\n\nLe das una lista de archivos (PDF o .txt). Te devuelve trozos de unas 200 palabras, cada uno con su documento y su página."),
  ("code", "6b.2"),
  ("md", "### 6b.3 · `preparar`: un vector por trozo\n\nSe hace una vez por grupo de documentos. Con los 5 manuales tarda unos segundos."),
  ("code", "6b.3"),
  ("md", "### 6b.4 · `buscar`: los trozos más parecidos\n\nEl parecido va de 0 a 1. Cuanto más alto, más se parece el trozo a tu pregunta."),
  ("code", "6b.4"),
  ("md", "### 6b.5 · `responder`: la respuesta con sus fuentes\n\nLas `REGLAS` son la instrucción de sistema: responder solo con los trozos, citar y no inventar."),
  ("code", "6b.5"),
  ("md", "### 6b.6 · El tablero en Gradio\n\nEl esqueleto de tu proyecto. Arranca con los documentos que ya preparaste; si subes PDF en la app, los lee y los prepara."),
  ("code", "6b.6"),
  ("md", "## Proyecto final\n\nCinco tareas. Cada una dice qué lograr y cómo saber que está bien; los pasos los decides tú.\n\n**Solo documentos públicos o no confidenciales.** Nunca datos confidenciales de SLB ni de clientes: el texto viaja a Google."),
  ("ejercicio", "Proyecto · tarea 1", "**Tu información.** Escoge de 2 a 5 documentos de tu área (un procedimiento, una norma, un manual de equipo), públicos o no confidenciales. Si no tienes, usa los manuales. Cárgalos y prepáralos. ¿Cuántos trozos salieron de cada documento? ¿Alguno salió con 0?",
   "Sube los archivos con la carpeta de la izquierda de Colab. Cambia la lista `rutas` y vuelve a correr `leer_pdfs` y `preparar`. Un documento con 0 trozos puede ser un escaneo: no tiene texto.", "t1"),
  ("ejercicio", "Proyecto · tarea 2", "**¿Te cita bien?** Escribe 3 preguntas cuya respuesta conoces y sabes en qué página está. ¿En cuántas la página citada es la correcta? Abre el PDF en esa página: ¿dice lo mismo que la respuesta?",
   "Incluye una pregunta cuya respuesta esté en una tabla.", "t2"),
  ("ejercicio", "Proyecto · tarea 3", "**Tu tablero.** Arma tu app de Gradio desde el esqueleto de 6b.6, con tus documentos y un título de tu área. Comprueba que una de tus preguntas de la tarea 2 responde igual en la app.",
   "No cambies las herramientas. Cambia el título, los textos de las cajas y agrega ejemplos de preguntas.", "t3"),
  ("ejercicio", "Proyecto · tarea 4", "**Tu valor agregado.** Agrega una cosa que lo haga útil para tu área. Ideas: no responder si ningún trozo se parece lo suficiente; mostrar los trozos con su parecido; responder como lista de pasos; buscar solo en un documento; recordar la conversación; sugerir la siguiente pregunta; guardar preguntas y respuestas en un CSV; responder en formato HSE (peligro, control, referencia). También puedes inventar la tuya. Muéstralo con una pregunta donde se note la diferencia.",
   "Casi todas las ideas se hacen cambiando las `REGLAS` o lo que devuelve `buscar`. Si te trabas, pídele ayuda a Gemini con tu código.", "t4"),
  ("ejercicio", "Proyecto · tarea 5", "**Compártelo.** Lanza la app con `share=True`, manda el enlace al chat y preséntala en un minuto: qué documentos, qué valor agregado, una pregunta que funciona y una que falla.",
   "La pregunta que falla vale tanto como la que funciona: dice dónde no confiar.", "t5"),
]
