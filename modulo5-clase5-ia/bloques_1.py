"""Bloque 1: ¿qué es un modelo de lenguaje? Tokens, alucinaciones y preguntas con trampa."""
BLOQUES = {
"1.1": '''# Cuántos tokens ve Gemini en cada palabra
palabras = ["a", "pozo", "petróleo", "perforación", "entretenimiento", "ferrocarrilero"]

for palabra in palabras:
    conteo = cliente.models.count_tokens(model="gemini-3.5-flash-lite", contents=palabra)
    # count_tokens le suma 1 a cualquier texto (por eso «a» daría 2); se lo restamos
    print(palabra, "→", conteo.total_tokens - 1, "tokens")''',
"1.2": '''# Un método que no existe: lo inventamos para esta clase
pregunta = ("¿Quién inventó el método de Paredes-Villacís para calcular la declinación "
            "de pozos? Responde en una frase.")

# La misma pregunta tres veces
for vez in range(3):
    print("-", preguntar(pregunta).strip())''',
"1.3": '''# Preguntas con trampa y su respuesta correcta
trucos = {
    "Quiero lavar mi carro. El lavadero de carros está a 50 metros de mi casa. ¿Voy caminando o en carro?": "carro",
    "¿Cuántas letras r tiene la palabra ferrocarrilero?": "5",
    "¿Cuál es la séptima letra de la palabra perforación?": "a",
    "¿Cuántas letras e tiene la palabra entretenimiento?": "4",
}

# La instrucción: que responda corto, como lo pediría un programa
corta = "Responde solo con la respuesta: una palabra o un número."

def acierta(respuesta, correcta):
    """True si la última palabra de la respuesta es la correcta."""
    ultima = respuesta.strip().split()[-1]            # la última palabra
    ultima = ultima.strip(".,:;!¡¿?*«»\\"'").lower()   # sin signos ni mayúsculas
    return ultima == correcta

# Cada pregunta una vez
for pregunta, correcta in trucos.items():
    r = preguntar(pregunta, instrucciones=corta)
    print(acierta(r, correcta), "·", r.strip())''',
"e7": '''# La segunda instrucción: que relea y piense antes de responder
piensa = ("Lee la pregunta dos veces. Si hay que contar letras, escribe la palabra letra por letra. "
          "Piensa paso a paso y termina con la respuesta sola en la última línea: una palabra o un número.")

# Cada pregunta 5 veces con cada instrucción; cuenta los errores
for nombre, instr in [("corta", corta), ("piensa", piensa)]:
    print("Instrucción:", nombre)
    for pregunta, correcta in trucos.items():
        respuestas = [preguntar(pregunta, instrucciones=instr) for vez in range(5)]
        errores = sum(not acierta(r, correcta) for r in respuestas)
        print(f"  {errores} errores de 5 · {pregunta[:45]}")''',
}

CELDAS = [
  ("md", "## 1. ¿Qué es un modelo de lenguaje?\n\n"
         "Un **modelo de lenguaje** es un programa que lee un texto y calcula qué palabra sigue. "
         "Escoge una, la pega al final y vuelve a leer todo para escoger la siguiente. Así escribe una respuesta entera.\n\n"
         "Aprendió leyendo una cantidad enorme de texto: tapaba la palabra siguiente, la adivinaba y se corregía cuando fallaba.\n\n"
         "No lee letras. Corta el texto en pedazos de palabra llamados **tokens**. "
         "`count_tokens` dice cuántos tokens ve Gemini en un texto."),
  ("code", "1.1"),
  ("md", "### Si no sabe, igual completa la frase\n\n"
         "El modelo no consulta una base de datos ni internet: solo predice el texto que sigue. "
         "Si la pregunta da por hecho algo que no existe, puede inventar una respuesta con toda seguridad. "
         "A eso se le llama **alucinar**. El método de esta pregunta no existe: lo inventamos nosotros."),
  ("code", "1.2"),
  ("md", "### ¿Qué tan listo es?\n\n"
         "Estas preguntas son fáciles para una persona. Van con una **instrucción**: un texto aparte que le dice al modelo cómo responder. "
         "Aquí le pedimos que responda solo con una palabra o un número. "
         "La función `acierta` mira la última palabra de la respuesta y la compara con la correcta."),
  ("code", "1.3"),
  ("ejercicio", 7, "Corre cada pregunta con trampa **5 veces** y cuenta los errores. Después cambia la instrucción por una tuya y vuelve a contar. ¿Cuántos errores de 20 hay con cada una? ¿Bajaron en las cuatro preguntas?",
   "Piensa en por qué falla: no ve letras sino tokens, y responde de corrido. La respuesta debe terminar en una palabra o un número para que `acierta` la pueda leer.", "e7"),
  ("md", "**Lo que esto significa:** el modelo predice texto, no comprueba lo que dice. Una instrucción mejor baja los errores pero no los quita. Cuando el resultado importa, lo verificas tú."),
]
