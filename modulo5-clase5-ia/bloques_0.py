"""Bloque común: la conexión y la ayuda para preguntar. Lo usan todos los bloques."""
BLOQUES = {
"0.1": '''# Hoy la clave viene escrita en el cuaderno y el instructor la borra al terminar la clase.
# En tu trabajo nunca la escribas en el código: va en los Secretos de Colab (el ícono de la llave).
from google import genai
from google.genai import types
CLAVE = "AQ.Xk3…9fQ"                      # la clave de hoy
cliente = genai.Client(api_key=CLAVE)''',
"0.2": '''import time

def preguntar(texto, instrucciones=None, modelo="gemini-3.5-flash-lite", **opciones):
    """Le manda un texto (o una lista con texto e imágenes) al modelo y devuelve su respuesta."""
    config = types.GenerateContentConfig(system_instruction=instrucciones, **opciones)
    for intento in range(5):
        try:
            return cliente.models.generate_content(model=modelo, contents=texto, config=config).text
        except Exception as e:          # si Google dice "muy rápido" (429) u "ocupado" (503), espera y reintenta
            error = e
            time.sleep(2 ** intento)
    raise error

print(preguntar("Saluda en una sola frase a un grupo de ingenieros de SLB."))''',
}
CELDAS = [
  ("md", "## 0. Conectarse a Gemini\n\nHoy la clave ya viene en el cuaderno: no tienes que configurar nada. El instructor la borra al terminar la clase. En tus proyectos, la clave va en los **Secretos** de Colab (el ícono de la llave, a la izquierda), nunca escrita en el código: el cuaderno se comparte y la clave no."),
  ("code", "%pip install -q -U google-genai pypdf"),
  ("code", "0.1"),
  ("md", "`preguntar` es la ayuda que vas a usar toda la clase. Si Google responde que vas muy rápido, espera y vuelve a intentar sola."),
  ("code", "0.2"),
]
