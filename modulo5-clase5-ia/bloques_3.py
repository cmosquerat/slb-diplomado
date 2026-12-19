"""Bloque 3: decidir con confianza con el modelo de decisión (gemini-decision-2). Ejercicios 11 y 12."""
BLOQUES = {
"3.1": '''import pandas as pd

# El modelo de decisión usa la API v1beta: otro cliente, la misma clave
decisor = genai.Client(api_key=CLAVE,
                       http_options={"api_version": "v1beta"})

def decidir(texto, pregunta):
    """Le hace una pregunta de decisión a un texto y devuelve la respuesta."""
    for intento in range(5):
        try:
            r = decisor.decisions.create(model="gemini-decision-2", input=texto,
                                         questions={"q": pregunta})
            return r.answers["q"]          # la respuesta a nuestra única pregunta
        except Exception as e:            # si Google dice "muy rápido", espera y reintenta
            error = e
            time.sleep(2 ** intento)
    raise error

# Una pregunta de sí o no: "noul"
devolucion = {"type": "noul",
              "instructions": "¿El cliente pide que le devuelvan el dinero?"}

r = decidir("Llegó roto. Quiero que me devuelvan lo que pagué.", devolucion)
print("Probabilidad de sí:", round(r.noul, 2))
print("Confianza:", round(r.confidence, 2))''',
"3.2": '''# 10 mensajes inventados al correo de una tienda en línea, con nuestra respuesta
mensajes = pd.DataFrame([
    ("Los audífonos llegaron rotos. Quiero que me devuelvan lo que pagué.", "sí"),
    ("¿A qué hora abren la tienda del Quicentro el domingo?", "no"),
    ("Me cobraron dos veces el mismo pedido. Reintégrenme el segundo cobro.", "sí"),
    ("El repartidor fue muy amable, gracias.", "no"),
    ("Cancelé la suscripción y me siguen cobrando. Exijo la devolución.", "sí"),
    ("Quiero cambiar la camisa por una talla M.", "no"),
    ("Mi pedido lleva 10 días de retraso. ¿Dónde está?", "no"),
    ("No quiero un cupón ni otro producto. Quiero mi plata de vuelta.", "sí"),
    ("El producto no sirve. Ustedes verán cómo me solucionan.", "no"),   # ambiguo
    ("Si no me llega mañana, cancelo todo.", "no"),                     # ambiguo
], columns=["mensaje", "pide_dinero"])

# Una llamada por mensaje: la probabilidad de sí y la confianza
respuestas = [decidir(m, devolucion) for m in mensajes["mensaje"]]
mensajes["prob_si"] = [round(r.noul, 2) for r in respuestas]
mensajes["confianza"] = [round(r.confidence, 2) for r in respuestas]
mensajes[["prob_si", "confianza"]]''',
"3.3": '''# Una pregunta de opción: el modelo escoge una de criteria
areas_nombres = {"type": "choice",
                 "instructions": "¿A qué área debe ir este correo?",
                 "criteria": {"Sistemas": "", "Talento humano": "",
                              "Logística": "", "Seguridad": ""}}

r = decidir("Se me olvidó la clave del correo.", areas_nombres)
print("Escoge:", r.choice, "· confianza", round(r.confidence, 2))
print({area: round(p, 2) for area, p in r.probabilities.items()})''',
"3.4": '''# 12 correos inventados a la mesa de ayuda de una empresa de servicios petroleros
correos = pd.DataFrame([
    ("Necesito un permiso de trabajo en caliente para soldar mañana.", "Seguridad"),
    ("Pedí permiso el viernes por una cita médica y nadie me responde.", "Talento humano"),
    ("Mi clave del correo caducó y no puedo entrar.", "Sistemas"),
    ("El casco que me entregaron está rajado. Necesito uno nuevo.", "Seguridad"),
    ("¿Quién reserva el hotel en el Coca para la próxima semana?", "Logística"),
    ("Me descontaron dos veces el seguro en el rol de pagos.", "Talento humano"),
    ("La radio de la camioneta no funciona.", "Logística"),
    ("Necesito instalar Python en mi laptop para el diplomado.", "Sistemas"),
    ("¿Cuándo es el próximo curso de manejo defensivo?", "Talento humano"),
    ("Un compañero se cortó la mano con una lámina. Ya está en el dispensario.", "Seguridad"),
    ("El GPS de la camioneta marca mal y no la ubican.", "Logística"),
    ("La impresora del campamento no imprime.", "Sistemas"),
], columns=["correo", "area"])
correos''',
"3.5": '''# Reportes de accidentes graves en petróleo y gas de EE. UU. (OSHA, desde 2015)
url = "https://raw.githubusercontent.com/cmosquerat/slb-diplomado/main/datos/accidentes_petroleros.csv"
reportes = pd.read_csv(url).drop(columns="relato_ingles")

practica = reportes[reportes["muestra"] == "práctica"]       # 16 para escribir la pregunta
evaluacion = reportes[reportes["muestra"] == "evaluación"]   # 80 para medirla una sola vez

print(practica["relato"].iloc[1])
print("Tipo según OSHA:", practica["tipo_de_evento"].iloc[1])''',
"3.6": '''# Los 8 tipos de evento, con la regla de cada uno (la de OSHA, en nuestras palabras)
definiciones = {
    "caída": "La persona cae: resbala o tropieza y cae al piso, o cae desde una altura "
             "(escalera, plataforma, torre, camión parado). También si salta desde una altura.",
    "contacto con objetos o equipos": "Un objeto o un equipo golpea, aprieta, atrapa, corta o "
             "aplasta a la persona: tuberías, llaves, cadenas, cables, piezas que se sueltan, "
             "máquinas que giran, o algo que sale disparado por la presión. No incluye vehículos en movimiento.",
    "fuego o explosión": "Hay fuego, una llamarada o una explosión: se encienden gases o vapores, "
             "o un recipiente estalla y se incendia.",
    "sustancia o ambiente dañino": "La persona recibe daño del ambiente o de una sustancia, sin fuego: "
             "descarga eléctrica, calor o frío extremo, químicos o gases tóxicos, falta de oxígeno, "
             "o se quema al tocar algo caliente.",
    "transporte": "Participa un vehículo en movimiento: un camión, un carro o un montacargas choca, "
             "se vuelca o atropella a alguien, o la persona cae de un vehículo que se mueve.",
    "personas o animales": "Otra persona agrede al trabajador, o un animal lo muerde o lo pica.",
    "sobreesfuerzo": "La lesión viene del esfuerzo del propio cuerpo, sin golpe ni caída: "
             "levantar, empujar, jalar o cargar algo pesado, o torcerse al moverse.",
    "no se puede saber": "El relato solo dice la lesión y no cuenta cómo pasó.",
}

# La pregunta con solo los nombres: las comillas de cada opción quedan vacías
tipo_nombres = {"type": "choice",
                "instructions": "¿Qué tipo de evento causó la lesión?",
                "criteria": {tipo: "" for tipo in definiciones}}''',
"3.7": '''def medir(filas, pregunta):
    """Le hace la pregunta a cada reporte y compara con lo que dijo OSHA."""
    salida = []
    for relato in filas["relato"]:
        r = decidir(relato, pregunta)            # una llamada por reporte
        salida.append({"modelo": r.choice,
                       "confianza": round(r.confidence, 2)})
    salida = pd.DataFrame(salida, index=filas.index)
    salida["osha"] = filas["tipo_de_evento"]    # lo que dijo la persona
    salida["acierta"] = salida["modelo"] == salida["osha"]
    return salida

# Solo 3 reportes, para ver la tabla que devuelve
prueba = medir(practica.head(3), tipo_nombres)
prueba''',
"3.8": '''# Lo que pasa del umbral va solo. Lo demás, a una persona
umbral = 0.8
# Los que no revisa nadie
solos = prueba[prueba["confianza"] >= umbral]
print("Se clasifican solos:", len(solos), "de", len(prueba))
print("Errores que se escapan:", (~solos["acierta"]).sum())''',
"e11": '''def rutear(pregunta):
    """Manda los 12 correos y cuenta los aciertos."""
    elegida = [decidir(c, pregunta).choice for c in correos["correo"]]
    return (pd.Series(elegida) == correos["area"]).sum()

# La misma pregunta, con una línea que dice qué entra en cada área
areas_definidas = {"type": "choice",
    "instructions": "¿A qué área debe ir este correo?",
    "criteria": {
        "Sistemas": "Computadoras, celulares, correo, claves, programas, "
                    "impresoras e internet. No incluye equipos de los vehículos.",
        "Talento humano": "Contratos, rol de pagos, vacaciones, permisos "
                          "personales, cursos y capacitaciones.",
        "Logística": "Vehículos y lo que llevan (radio, GPS), viajes, "
                     "hoteles, envíos y bodega.",
        "Seguridad": "Accidentes, permisos de trabajo, equipo de protección "
                     "(cascos, guantes, botas) y riesgos en el sitio."}}

print("Solo nombres:", rutear(areas_nombres), "de 12")
print("Con definiciones:", rutear(areas_definidas), "de 12")''',
"e12": '''# La pregunta con la regla de cada tipo en criteria
tipo_definido = {"type": "choice",
                 "instructions": "¿Qué tipo de evento causó la lesión? "
                                 "Fíjate en lo que pasó, no en la lesión.",
                 "criteria": definiciones}

# Una sola vez en los 80 de evaluación (80 llamadas)
resultado80 = medir(evaluacion, tipo_definido)
print("Acierta:", resultado80["acierta"].sum(), "de 80")

# Los mismos 80 con cuatro umbrales
filas = []
for u in [0.6, 0.7, 0.8, 0.9]:
    solos = resultado80[resultado80["confianza"] >= u]
    errores = (~solos["acierta"]).sum()
    filas.append({"umbral": u, "van_solos": len(solos), "errores": errores,
                  "errores_%": round(100 * errores / len(solos), 1)})
pd.DataFrame(filas)''',
}

CELDAS = [
  ("md", "## 3. Decidir con confianza\n\nUn **modelo de lenguaje** escribe: lee tu texto y responde con un texto nuevo. Muchas veces no quieres un texto, quieres una decisión: ¿a qué área va este correo?, ¿qué tipo de accidente fue? Para eso sirve un **modelo de decisión**: no escribe, solo escoge entre las opciones que tú le das. Y con cada respuesta dice qué tan seguro está: la **confianza**, un número de 0 a 1."),
  ("md", "### 3.1 Una pregunta de sí o no\n\n`decidir` es la ayuda de este bloque: le hace **una** pregunta a **un** texto. La pregunta es un diccionario con el tipo (`noul` es sí o no) y las instrucciones."),
  ("code", "3.1"),
  ("md", "### 3.2 Demo resuelta: diez mensajes inventados\n\nLos escribimos nosotros, como los que llegan al correo de una tienda en línea. La columna `pide_dinero` es nuestra respuesta. Los dos últimos son ambiguos a propósito: fíjate qué pasa con la confianza."),
  ("code", "3.2"),
  ("md", "### 3.3 Una pregunta de opción\n\nCon `\"type\": \"choice\"` el modelo escoge una opción de `criteria`. Cada opción lleva un texto: aquí está vacío, así que el modelo solo ve el nombre."),
  ("code", "3.3"),
  ("md", "### 3.4 Doce correos inventados a la mesa de ayuda\n\nLos escribimos nosotros, como los que llegan a la mesa de ayuda de una empresa de servicios petroleros. La columna `area` es a dónde debería ir cada uno: también la pusimos nosotros."),
  ("code", "3.4"),
  ("ejercicio", 11, "Manda los 12 correos con `areas_nombres` y cuenta los aciertos. Después escribe qué entra en cada área y vuelve a medir. ¿Cuántos aciertos ganas?",
   "La regla va entre las comillas de cada opción. Fíjate en el correo que falla: ahí está lo que le falta a tu regla.", "e11"),
  ("md", "### 3.5 El caso: accidentes graves en petróleo y gas\n\nEs el mismo archivo del bloque 2. Cada fila es un accidente grave que una empresa de EE. UU. reportó a OSHA desde 2015. El `relato` está traducido al español. `tipo_de_evento` lo puso una persona de OSHA al leer el relato.\n\nLos 16 de **práctica** sirven para escribir la pregunta. Los 80 de **evaluación** se usan **una sola vez**, al final, para saber cuánto acierta."),
  ("code", "3.5"),
  ("md", "### 3.6 Los tipos de evento y sus reglas"),
  ("code", "3.6"),
  ("md", "### 3.7 Medir una pregunta\n\n`medir` le pregunta a cada reporte y compara con OSHA. Aquí solo con 3 reportes, para ver la tabla que devuelve."),
  ("code", "3.7"),
  ("md", "### 3.8 Un umbral de confianza\n\nEl **umbral** es una línea que pones tú. Lo que tiene confianza igual o mayor va solo. Lo demás lo revisa una persona."),
  ("code", "3.8"),
  ("ejercicio", 12, "Mini proyecto · El área de seguridad quiere que el modelo ponga solo el tipo de evento cuando está seguro, y que una persona revise los demás. Pregunta con las 8 definiciones a los 80 de evaluación, una sola vez. Con los umbrales 0,6, 0,7, 0,8 y 0,9: ¿cuántos van solos y cuántos errores se escapan? Si el área acepta a lo sumo 1 error de cada 20 que van solos, ¿qué umbral escoges?",
   "La confianza ya viene en la tabla que devuelve `medir`: no hace falta volver a llamar al modelo para cada umbral.", "e12"),
]
