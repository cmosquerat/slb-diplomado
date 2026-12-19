"""Bloque 6a: el comienzo del proyecto final. Qué es un vector (embedding) y cómo se mide el parecido entre dos textos."""
BLOQUES = {
"6a.1": '''import time
import numpy as np

def vector(texto):
    """Las coordenadas de un texto: la lista de números que le da Gemini."""
    for intento in range(5):                                  # si Google está ocupado, reintenta
        try:
            r = cliente.models.embed_content(model="gemini-embedding-001", contents=texto)
            return np.array(r.embeddings[0].values)           # una lista de 3.072 números
        except Exception:
            time.sleep(2 ** intento)                          # espera 1, 2, 4, 8 y 16 segundos
    raise RuntimeError("Google no respondió. Vuelve a intentar en un minuto.")

def parecido(a, b):
    """Qué tan cerca quedan dos textos, de 0 a 1 (la similitud coseno)."""
    va, vb = vector(a), vector(b)                             # las coordenadas de cada uno
    coseno = va @ vb / (np.linalg.norm(va) * np.linalg.norm(vb))   # 1 si dicen lo mismo
    return round(float(coseno), 2)                            # con dos decimales

# Un ejemplo: los números de una frase, y dos parecidos
v = vector("Hay una fuga de gas en la válvula.")
print(len(v), "números")
print(v[:4].round(3))                                         # los primeros cuatro
print(parecido("Hay una fuga de gas en la válvula.", "Se escapa gas por el cabezal del pozo."))
print(parecido("Hay una fuga de gas en la válvula.", "El almuerzo de la cuadrilla llega a las doce."))''',
"c6a": '''pregunta = "¿Qué hago si huele a gas cerca del pozo?"
frases = ["Si notas olor a huevo podrido, sal del área y avisa al supervisor.",
          "El pozo de agua del campamento está cerca del comedor.",
          "Usa casco y botas con punta de acero en la locación.",
          "El almuerzo de la cuadrilla llega a las doce."]

# El parecido de cada frase con la pregunta
for frase in frases:
    print(f"{parecido(pregunta, frase):.2f}  {frase}")''',
}

CELDAS = [
  ("md", "## 6. Proyecto final: un asistente que responde con tus documentos\n\n"
         "Gemini no ha leído los manuales de tu área. El asistente que vas a armar hace lo que haría una persona: "
         "**busca primero** las páginas que sirven y **responde después**, solo con esas, diciendo de dónde lo sacó. "
         "Eso se llama **RAG** (*Retrieval-Augmented Generation*).\n\n"
         "### 6a. Vectores: las coordenadas de una frase\n\n"
         "Para buscar por significado, cada texto se convierte en una lista de números: su **vector** (en inglés, *embedding*). "
         "Es como la latitud y la longitud de un lugar en el GPS, pero con 3.072 números en vez de 2. "
         "Textos que dicen cosas parecidas reciben vectores cercanos, aunque usen otras palabras.\n\n"
         "`parecido(a, b)` mide qué tan cerca quedan dos textos, de 0 a 1. Lo que importa es cuál queda más alto: "
         "dos frases que no tienen nada que ver quedan entre 0,5 y 0,6, no en 0."),
  ("code", "6a.1"),
  ("ejercicio", "Proyecto · calentamiento",
   "**Calentamiento.** Escribe una pregunta que te hagan en tu trabajo y 4 frases de tu área. "
   "Antes de medir, apuesta cuál de las 4 queda más cerca de la pregunta. ¿Acertaste? "
   "¿La que ganó repite palabras de la pregunta, o dice lo mismo con otras?",
   "Llama a `parecido` una vez por frase, siempre con tu pregunta. "
   "Prueba también una frase que repita palabras de la pregunta pero hable de otra cosa.", "c6a"),
]
