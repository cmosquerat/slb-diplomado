"""
Machine Learning for Petroleum Engineers Using Python
Modulo 6 - Clase 1: genera el cuaderno de la clase.

Este script ESCRIBE el .ipynb y queda versionado para poder regenerarlo.

Los ejercicios son abiertos: traen el problema, la pregunta por responder y
una pista. No traen los pasos ni dicen qué entregar: decidir qué calcular es
parte del ejercicio. La solución va en la lámina siguiente de la
presentación. Para comprobar que el cuaderno corre, el script puede escribir
además una copia con las soluciones puestas:

Uso:  python3 mknb.py                    # solo el cuaderno de la clase
      python3 mknb.py /ruta/copia.ipynb  # además, la copia resuelta

Las redes del cuaderno son las mismas de cifras.py (mismas capas, mismas
semillas, mismas épocas), así que el cuaderno resuelto debe dar las cifras de
las láminas.
"""

import json
import sys

NOMBRE = "Modulo6_Clase1_Redes_Neuronales.ipynb"
BASE = "https://raw.githubusercontent.com/cmosquerat/slb-diplomado/main/datos/"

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


def ejercicio(n, problema, pista, solucion):
    """Ejercicio abierto: el problema, una pista, un espacio para el prompt y una celda vacía.

    No lleva pasos ni dice qué entregar: decidir qué calcular es parte del
    ejercicio. La pista da la idea, nunca el código ni el resultado. Las
    celdas que siguen no pueden depender de la solución.
    """
    md(f"### ✏️ Ejercicio {n}\n\n{problema.strip()}\n\n*Pista:* {pista.strip()}")
    md("**Su prompt.** Escríbanlo aquí antes de enviarlo al asistente (doble "
       "clic para editar esta celda). Recuerden las cinco partes: contexto, "
       "tarea, condiciones, resultado esperado y verificación.\n\n> ")
    clase.append(_celda("code", "# Escriban aquí su código\n"))
    resuelto.append(_celda("code", solucion))


# ================================================================ PORTADA ===
md(r"""
# Módulo 6 · Clase 1 — Redes neuronales

**Machine Learning for Petroleum Engineers Using Python** · SLB Ecuador / UDLA

---

Este cuaderno va a la par de la presentación: cada sección lleva el mismo número
que la lámina que dice *"En el cuaderno"*, y cada ejercicio, el mismo número que
su lámina.

**El tema de hoy.** Una **red neuronal** es un modelo supervisado, como la
regresión lineal o el bosque aleatorio: aprende de filas con la respuesta
conocida y después predice. Hoy se ve de qué está hecha, cómo se arma una en
Keras, cómo se entrena y cómo se sabe si aprendió bien.

**Los datos de hoy**

1. **Una onda** (datos de ejemplo): 300 puntos que suben y bajan. Sirven para
   ver el método sin distracciones.
2. **El examen médico de 768 pacientes** y si se les diagnosticó diabetes. Es
   una tabla real y pequeña, muy usada para armar la primera red.

**Sobre los resultados.** Una red empieza con pesos elegidos al azar. Para que
todos obtengamos lo mismo, antes de crear cada red se fija una semilla con
`keras.utils.set_random_seed(42)`. Con la semilla fija, sus resultados deben
coincidir con los de las láminas, aunque pueden cambiar en algún decimal según
la versión de Keras y el computador.

**Cómo son los ejercicios.** No traen los pasos ni dicen qué calcular. Traen un
problema, una pregunta por responder y una pista. Pueden resolverlos con el
asistente de IA de Colab, pero el problema se lo plantean ustedes, ustedes
deciden qué calcular y ustedes revisan lo que obtienen.

**Cómo usar este cuaderno.** Cada celda se ejecuta con ▶ o con
`Shift + Enter`, en orden. Las celdas que entrenan una red tardan entre 5 y
30 segundos. Las celdas que no son ejercicios funcionan aunque no hayan
resuelto los ejercicios.
""")

# ===================================================================== 0 ===
md(r"""
---
## 0 · Antes de empezar: la GPU y las librerías

Entrenar una red es hacer muchísimas multiplicaciones y sumas. Una **GPU**, la
tarjeta gráfica, hace miles de esas cuentas al mismo tiempo. Por eso las redes
grandes se entrenan con GPU.

**Cómo activarla en Colab.** En el menú *Entorno de ejecución → Cambiar tipo de
entorno de ejecución*, elijan **GPU T4** y guarden. Al cambiarlo, el cuaderno
se reinicia, así que conviene hacerlo antes de ejecutar la primera celda.

Con tablas pequeñas como las de hoy la diferencia casi no se nota: el
procesador del computador termina en segundos. La GPU hace falta cuando la red
es muy grande o cuando los datos son millones de filas, imágenes, audio o
texto.
""")

code(r"""
# numpy: cálculos. pandas: tablas. matplotlib: gráficos
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
# TensorFlow es el motor que hace las cuentas. Keras es la librería para crear y entrenar redes; layers trae las capas
import tensorflow as tf
import keras
from keras import layers
# scikit-learn: los modelos que ya conocen, separar filas, estandarizar y medir el resultado
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import r2_score
""")

code(r"""
# ¿Este cuaderno tiene una GPU disponible?
gpus = tf.config.list_physical_devices('GPU')
print('GPU disponible:', 'sí' if gpus else 'no')
""")

md(r"""
Si dice «no», el cuaderno usa solo el procesador. Todo lo de hoy funciona
igual; algunas celdas tardan unos segundos más.
""")

code(r"""
# El archivo de datos de la clase, en GitHub
BASE = '""" + BASE + r"""'
URL_DIABETES = BASE + 'diabetes_pima.csv'
""")

# ================================================================ SECCIÓN 1 ===
md(r"""
---
## 1 · Una relación que no es una recta

### 1.1 · Datos de ejemplo: una onda

Son 300 puntos. Cada uno tiene una entrada, `x`, y una respuesta, `y`. Son
**datos de ejemplo**, creados con una fórmula para ver el método sin
distracciones.
""")

code(r"""
# Datos de ejemplo: 300 valores de x entre -3 y 3, ordenados de menor a mayor
azar = np.random.default_rng(42)
x = np.sort(azar.uniform(-3, 3, 300))
# La respuesta es una onda, más un poco de ruido para que se parezca a una medición
y = np.sin(1.6 * x) + azar.normal(0, 0.12, 300)
# Cuántos valores tiene cada lista
print(x.shape, y.shape)
""")

code(r"""
# Los 300 puntos: la entrada en el eje horizontal y la respuesta en el vertical
fig, ax = plt.subplots(figsize=(9, 4))
ax.scatter(x, y, s=10, color='gray')
# Los nombres de los ejes
ax.set_xlabel('x')
ax.set_ylabel('y')
plt.show()
""")

md(r"""
Al aumentar `x`, la respuesta sube, baja y vuelve a subir.

Esta forma no es rara en datos reales. La eficiencia de una bomba sube con el
caudal hasta cierto punto y después baja. El combustible que gasta un camión
por kilómetro es alto a baja velocidad, baja a velocidad media y vuelve a
subir en carretera. En esos casos la respuesta no sube ni baja siempre al
mismo ritmo.

Los modelos esperan una tabla con una columna por cada entrada. Aquí `x` es
una lista de 300 valores, y `x.reshape(-1, 1)` la convierte en una tabla de
300 filas y una columna.
""")

ejercicio(1, r"""
**¿Puede una regresión lineal predecir estos datos?**

**El problema.** La sección 1.1 crea 300 puntos de ejemplo: la respuesta `y`
sube, baja y vuelve a subir al aumentar `x`. Entrenen una regresión lineal, el
modelo del módulo 3, para predecir `y` a partir de `x`.

**Para responder.** ¿Qué R² logra? ¿Qué muestra el gráfico de sus predicciones
sobre los puntos? ¿Cambiaría algo con más datos o con otros coeficientes?
""", r"""
Es el mismo `LinearRegression` del módulo 3. Dibujen la predicción encima de
los puntos antes de mirar el R².
""", r"""
# Una regresión lineal para predecir y a partir de x
recta = LinearRegression().fit(x.reshape(-1, 1), y)
# Lo que predice para cada punto, y su R²
pred_recta = recta.predict(x.reshape(-1, 1))
print('R² de la regresión lineal:', round(r2_score(y, pred_recta), 3))

# Los puntos, y encima lo que predice la regresión lineal
fig, ax = plt.subplots(figsize=(9, 4))
ax.scatter(x, y, s=10, color='gray', label='datos de ejemplo')
ax.plot(x, pred_recta, color='red', linewidth=2, label='regresión lineal')
# Los nombres de los ejes y la leyenda
ax.set_xlabel('x')
ax.set_ylabel('y')
ax.legend()
plt.show()
""")

# ================================================================ SECCIÓN 2 ===
md(r"""
---
## 2 · La neurona

### 2.1 · Una neurona, a mano

Una **neurona** es la pieza más pequeña de una red. Recibe varios números y
devuelve uno solo. Para entender su cuenta hacen falta tres términos:

- Una **entrada** es un número: el valor de una columna en una fila. Puede ser
  la glucosa de una paciente, la presión de un pozo en una hora o la edad de un
  cliente.
- Un **peso** es el número por el que se multiplica una entrada. Dice cuánto
  cuenta esa entrada y en qué sentido: con un peso positivo la entrada suma,
  con uno negativo resta, y con un peso de cero no cuenta.
- El **sesgo** es un número propio de la neurona, que se suma al final. Es lo
  que entrega la neurona cuando todas las entradas valen cero: su punto de
  partida.

La cuenta se llama **suma ponderada**: cada entrada por su peso, todo sumado,
más el sesgo.
""")

code(r"""
# Una neurona con dos entradas
fila = np.array([2, 3])              # las dos entradas: los valores de una fila
pesos = np.array([0.5, -1.0])        # un peso para cada entrada
sesgo = 1.5                          # un solo sesgo para toda la neurona

# Cada entrada por su peso
productos = fila * pesos
print('entrada por peso:', productos)
# La suma ponderada: los productos sumados, más el sesgo
suma = productos.sum() + sesgo
print('suma ponderada:', suma)
""")

md(r"""
Con las entradas 2 y 3, los productos dan 1 y −3, y la suma ponderada da −0,5.

Es la misma cuenta de una regresión lineal: los pesos son los coeficientes y
el sesgo es el intercepto.

**Una neurona puede tener muchas entradas.** Tiene tantas como columnas
reciba, con un peso por cada entrada y un solo sesgo. Con muchas entradas la
cuenta se escribe con `np.dot`, que multiplica cada entrada por su peso y suma
todo.
""")

code(r"""
# Una neurona con ocho entradas: ocho pesos y un solo sesgo
fila_8 = np.array([6, 148, 72, 35, 0, 33.6, 0.627, 50])              # los ocho valores de una fila
pesos_8 = np.array([0.1, 0.02, -0.01, 0.0, 0.0, 0.05, 0.5, 0.01])    # un peso por entrada, puestos a mano
sesgo_8 = -4.0

# np.dot hace la misma cuenta: cada entrada por su peso, todo sumado
suma_8 = np.dot(fila_8, pesos_8) + sesgo_8
print('pesos:', len(pesos_8), '| sesgos: 1')
print('suma ponderada:', round(suma_8, 2))
""")

md(r"""
La cuenta es la misma con 2 entradas, con 8 o con 1.000. Los ocho valores son
los de la primera paciente de la tabla de la sección 5.

En cualquier tabla pasa igual: si hay 30 columnas de entrada, la neurona tiene
30 pesos y un sesgo. Aquí los pesos están puestos a mano. En una red, los
encuentra el entrenamiento.
""")

# ================================================================ SECCIÓN 3 ===
md(r"""
---
## 3 · La función de activación

Una neurona que solo hace la suma ponderada calcula una **función lineal**:
una recta si tiene una entrada, un plano si tiene dos. La suma de varias
funciones lineales es otra función lineal. Por eso una red de neuronas así,
por grande que sea, hace lo mismo que una regresión lineal.

Una **función de activación** es una función que la neurona le aplica a su
suma ponderada antes de entregarla. Sirve para que la salida deje de ser
lineal: le da a la red la **no linealidad** que necesita para seguir
relaciones que no son una recta.

### 3.1 · La ReLU, a mano

La función de activación más usada se llama **ReLU** (*rectified linear
unit*, unidad lineal rectificada). Su regla es corta: si el número es
negativo, devuelve cero; si es positivo, lo deja igual. Es el máximo entre
cero y el número.
""")

code(r"""
# La ReLU: el máximo entre cero y el número
def relu(z):
    return np.maximum(0, z)

# Con varios valores: los negativos pasan a cero y los positivos quedan igual
z = np.array([-3, -0.5, 0, 0.5, 2, 10])
print('entra:', z)
print('sale: ', relu(z))

# La neurona de la sección 2.1: su suma ponderada era -0,5
print('salida de la neurona con ReLU:', relu(suma))
""")

md(r"""
La suma ponderada de la neurona de la sección 2.1 era −0,5, y la ReLU la deja
en 0: se dice que la neurona **no se activa**. Con una suma positiva, la
neurona entrega la suma tal como está.

Ese cambio en cero es lo que hace que la salida ya no sea una función lineal.
Pasa con cualquier dato: una neurona con ReLU entrega cero para unas filas y
un valor positivo para otras, y sus pesos y su sesgo deciden para cuáles.

### 3.2 · Una red para la onda

Una **red neuronal** son neuronas organizadas en **capas**: las entradas, una
o varias **capas ocultas** de neuronas y una **capa de salida**, que entrega
la predicción.

Las dos funciones que siguen sirven para probar redes con la onda. Están
escritas con Keras, la librería para redes neuronales. Por ahora basta con
usarlas: **Keras se explica línea por línea en la sección 5**.

`entrenar_red(capas, activacion)` arma una red, la entrena con la onda y la
devuelve. `capas` es la lista de neuronas de cada capa oculta, y `activacion`,
la función de activación. Por ejemplo:

- `entrenar_red([16], 'relu')` tiene una capa oculta de 16 neuronas con ReLU.
- `entrenar_red([16, 16], 'relu')` tiene dos capas ocultas de 16 neuronas.
- `entrenar_red([16], None)` tiene 16 neuronas sin función de activación.
""")

code(r"""
def entrenar_red(capas, activacion):
    # La misma semilla siempre, para que todos obtengamos los mismos pesos iniciales
    keras.utils.set_random_seed(42)
    # Una red vacía, a la que se le agregan las capas una por una
    red_nueva = keras.Sequential()
    red_nueva.add(keras.Input(shape=(1,)))                             # una entrada: x
    for neuronas in capas:                                             # una capa oculta por cada número de la lista
        red_nueva.add(layers.Dense(neuronas, activation=activacion))
    red_nueva.add(layers.Dense(1))                                     # capa de salida: una neurona, sin activación
    # Cómo se mide el error y con qué método se ajustan los pesos
    red_nueva.compile(optimizer=keras.optimizers.Adam(learning_rate=0.01), loss='mse')
    # Entrenar: 500 pasadas por los 300 puntos de la onda
    red_nueva.fit(x.reshape(-1, 1), y, epochs=500, batch_size=32, verbose=0)
    return red_nueva
""")

md(r"""
La función `dibujar` recibe una lista de redes y una lista con sus nombres.
Dibuja los puntos de la onda y, encima, lo que predice cada red. También
escribe el R² de cada una.
""")

code(r"""
def dibujar(redes, nombres):
    # Los 300 puntos de la onda, en gris
    fig, ax = plt.subplots(figsize=(9, 4))
    ax.scatter(x, y, s=10, color='lightgray')
    # Valores de x muy seguidos, para dibujar como una línea lo que predice cada red
    rejilla = np.linspace(-3, 3, 200).reshape(-1, 1)
    for una_red, nombre in zip(redes, nombres):
        # El R² de la red con los 300 puntos
        r2 = round(r2_score(y, una_red.predict(x.reshape(-1, 1), verbose=0).ravel()), 3)
        print(nombre, '| R²:', r2)
        # La línea de lo que predice la red
        ax.plot(rejilla, una_red.predict(rejilla, verbose=0).ravel(), linewidth=2, label=nombre)
    # Los nombres de los ejes y la leyenda
    ax.set_xlabel('x')
    ax.set_ylabel('y')
    ax.legend()
    plt.show()

# Una red con una capa oculta de 16 neuronas con ReLU
red_16_relu = entrenar_red([16], 'relu')
dibujar([red_16_relu], ['16 neuronas con ReLU'])
""")

md(r"""
El R² es alrededor de 0,963: la red sigue la onda.

Lo que predice está hecho de tramos rectos unidos: es una función **lineal por
tramos**. Cada neurona con ReLU aporta un cambio de pendiente en un punto
distinto, y la capa de salida los suma.

Con más neuronas hay más tramos, y la red puede aproximar relaciones más
complicadas. Eso vale para cualquier tabla, aunque con varias columnas de
entrada ya no se pueda dibujar.
""")

ejercicio(2, r"""
**¿Puede una red sin función de activación seguir la onda si tiene más
neuronas y más capas?**

**El problema.** Un colega propone seguir la onda con una red sin función de
activación, pero más grande. Primero, una capa oculta de 16 neuronas. Si no
alcanza, tres capas ocultas de 16 neuronas.

**Para responder.** ¿Alguna de las dos sigue la onda? ¿En qué se diferencian de
la red de 16 neuronas con ReLU de la sección 3.2? Expliquen por qué.
""", r"""
`entrenar_red` recibe la lista de capas y la función de activación. Para una
red sin función de activación se escribe `None`. Comparen los resultados con
el de la regresión lineal del ejercicio 1.
""", r"""
# Una capa oculta de 16 neuronas, sin función de activación
red_16_sin = entrenar_red([16], None)
# Tres capas ocultas de 16 neuronas, sin función de activación
red_tres_sin = entrenar_red([16, 16, 16], None)

# Las dos predicciones sobre los puntos, junto con la red de 16 neuronas con ReLU de la sección 3.2
dibujar([red_16_sin, red_tres_sin, red_16_relu],
        ['16 neuronas sin activación', 'tres capas de 16 sin activación', '16 neuronas con ReLU'])

# Para comparar: el R² de una regresión lineal
recta = LinearRegression().fit(x.reshape(-1, 1), y)
print('regresión lineal | R²:', round(r2_score(y, recta.predict(x.reshape(-1, 1))), 3))
""")

# ================================================================ SECCIÓN 4 ===
md(r"""
---
## 4 · El perceptrón multicapa y cómo aprende

La red de la sección 3.2 tiene nombre: es un **perceptrón multicapa** (MLP,
por sus siglas en inglés). Es una red en la que las neuronas están en capas y
cada neurona recibe todas las salidas de la capa anterior. A esas capas se les
dice **densas**.

Los pesos y los sesgos de todas las neuronas son los **parámetros** de la red.
Entrenar es buscar los parámetros con los que la red predice mejor. La red
empieza con pesos al azar y repite cuatro pasos:

1. Predice con los pesos que tiene en ese momento.
2. Mide el error de esas predicciones con una **función de pérdida**.
3. Calcula, para cada peso, hacia dónde hay que moverlo para que el error
   baje. Esa dirección se llama **gradiente**.
4. Mueve cada peso un poco en esa dirección. El tamaño de ese movimiento es la
   **tasa de aprendizaje**.

A este método se le llama **descenso del gradiente**. Dos términos más:

- Una **época** es una pasada completa por los datos de entrenamiento.
- Un **lote** es el grupo de filas con el que se hace cada corrección de los
  pesos.

### 4.1 · El error baja época por época

La celda entrena una red de 8 neuronas con ReLU para la onda y guarda el error
de cada época.
""")

code(r"""
# Una red de 8 neuronas con ReLU para la onda
keras.utils.set_random_seed(42)
red_onda = keras.Sequential([keras.Input(shape=(1,)), layers.Dense(8, activation='relu'), layers.Dense(1)])
red_onda.compile(optimizer=keras.optimizers.Adam(learning_rate=0.01), loss='mse')
# fit entrena la red 500 épocas y devuelve la historia: el error de cada época
historia_onda = red_onda.fit(x.reshape(-1, 1), y, epochs=500, batch_size=32, verbose=0)

# El error en algunas épocas
error = historia_onda.history['loss']
for epoca in [1, 10, 50, 100, 500]:
    print('época', epoca, '| error:', round(error[epoca - 1], 3))

# El error de las 500 épocas: una época en cada punto del eje horizontal
fig, ax = plt.subplots(figsize=(9, 4))
ax.plot(range(1, len(error) + 1), error, color='red')
# Los nombres de los ejes
ax.set_xlabel('época')
ax.set_ylabel('error (promedio de los errores al cuadrado)')
plt.show()
""")

md(r"""
En la primera época el error es alrededor de 1,113. En la décima ya bajó a
0,302, y desde la época 50 se queda cerca de 0,02.

Así se ve el entrenamiento de cualquier red: el error baja rápido al comienzo
y después cada vez menos. No llega a cero porque los puntos tienen ruido, y el
ruido no se puede predecir.
""")

# ================================================================ SECCIÓN 5 ===
md(r"""
---
## 5 · Una red en Keras, paso a paso

**Keras** es la librería de Python para armar y entrenar redes neuronales.
Viene instalada en Colab y trabaja sobre TensorFlow, el motor de Google que
hace las cuentas. En scikit-learn se elige un modelo ya hecho. En Keras la red
se arma capa por capa, y por eso hay más decisiones que tomar.

Una red en Keras se escribe en cuatro pasos: **definir** las capas,
**compilar** (decir cómo se mide el error y cómo se corrigen los pesos),
**entrenar** y **evaluar**.

### 5.1 · Cargar los datos

**El caso.** El examen médico de 768 mujeres de 21 años o más, de un estudio
del Instituto Nacional de Diabetes y Enfermedades Digestivas y Renales de
Estados Unidos, publicado en 1988. Cada fila es **una paciente**: ocho medidas
del examen y si se le diagnosticó diabetes en los cinco años siguientes.

| Columna | Qué es |
|---|---|
| `embarazos` | Número de embarazos |
| `glucosa` | Glucosa en la sangre dos horas después de tomar una bebida azucarada, en mg/dL |
| `presion` | Presión arterial diastólica, la más baja de las dos que se miden, en mm Hg |
| `pliegue` | Grosor del pliegue de piel del brazo, en mm. Es una medida de la grasa corporal |
| `insulina` | Insulina en la sangre a las dos horas, en µU/mL |
| `imc` | Índice de masa corporal: el peso en kilos dividido por el cuadrado de la estatura en metros |
| `antecedentes` | Un puntaje que resume cuántos familiares tienen diabetes y qué tan cercanos son |
| `edad` | Edad, en años |
| `diabetes` | **Lo que se quiere predecir:** 1 si se le diagnosticó diabetes, 0 si no |

**La pregunta del caso.** Con las ocho medidas del examen, ¿a qué pacientes se
les va a diagnosticar diabetes?
""")

code(r"""
# Leer la tabla desde GitHub
pacientes = pd.read_csv(URL_DIABETES)
# Filas y columnas
print(pacientes.shape)
# Las primeras cinco filas
pacientes.head()
""")

code(r"""
# Cuántas pacientes tienen diabetes (1) y cuántas no (0)
print(pacientes['diabetes'].value_counts())

# Cuántos ceros hay en cinco de las columnas de medidas
print((pacientes[['glucosa', 'presion', 'pliegue', 'insulina', 'imc']] == 0).sum())
""")

md(r"""
Tienen diabetes 268 de las 768 pacientes, el 35 %.

**Hay ceros que no son mediciones.** Nadie tiene la glucosa, la presión o el
índice de masa corporal en cero: en esas columnas el cero quiere decir que el
dato no se midió. Pasa en 5 filas de `glucosa`, 35 de `presion`, 227 de
`pliegue`, 374 de `insulina` y 11 de `imc`.

Hoy se dejan como están, para concentrarse en la red. En un proyecto se tratan
como datos faltantes, como en el módulo 2.

### 5.2 · Partir y estandarizar

Antes de entrenar una red hay dos preparaciones, y valen para cualquier tabla:

1. **Partir.** Una parte de las filas se guarda para probar la red al final,
   con pacientes que no vio. `stratify=y` hace que la proporción de pacientes
   con diabetes sea la misma en las dos partes.
2. **Estandarizar.** Una red corrige todos sus pesos con pasos del mismo
   tamaño. Si una columna va de 0 a 846, como `insulina`, y otra de 0,1 a 2,4,
   como `antecedentes`, esos pasos le sirven a una y no a la otra, y la red
   aprende mal. Al estandarizar, cada columna queda con media 0 y desviación
   estándar 1. La media y la desviación se calculan solo con las filas de
   entrenamiento, para no usar información de las filas de prueba.
""")

code(r"""
entradas = ['embarazos', 'glucosa', 'presion', 'pliegue', 'insulina', 'imc', 'antecedentes', 'edad']
X = pacientes[entradas]          # las ocho columnas de entrada
y = pacientes['diabetes']        # lo que se quiere predecir: 1 = con diabetes

# 75 % para entrenar y 25 % para probar, con la misma proporción de diabetes en las dos partes
X_ent, X_pru, y_ent, y_pru = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)

escala = StandardScaler().fit(X_ent)     # la media y la desviación se calculan solo con el entrenamiento
Z_ent = escala.transform(X_ent)          # cada columna queda con media 0 y desviación 1
Z_pru = escala.transform(X_pru)
print(Z_ent.shape, Z_pru.shape)
""")

md(r"""
Quedan 576 pacientes para entrenar y 192 para probar, con ocho columnas.

### 5.3 · Definir la red

Definir es decir qué capas tiene la red, en orden:

- `keras.Sequential([...])` arma una red en la que las capas van una detrás de
  otra.
- `keras.Input(shape=(8,))` dice cuántas entradas tiene cada fila. Son ocho,
  una por cada columna de medidas.
- `layers.Dense(16, activation='relu')` es una capa densa de 16 neuronas con
  ReLU. Cada neurona recibe las ocho entradas. La segunda capa oculta tiene 8
  neuronas, y cada una recibe las 16 salidas de la primera.
- `layers.Dense(1, activation='sigmoid')` es la capa de salida. La respuesta
  es sí o no, así que es una sola neurona con la función **sigmoide**, que
  convierte la suma ponderada en un número entre 0 y 1: la probabilidad de que
  la paciente tenga diabetes. Es la misma curva de la regresión logística.

`red.summary()` muestra la red que quedó armada.
""")

code(r"""
keras.utils.set_random_seed(42)                  # los mismos pesos iniciales para todos
red = keras.Sequential([
    keras.Input(shape=(8,)),                     # ocho entradas: una por columna
    layers.Dense(16, activation='relu'),         # primera capa oculta: 16 neuronas con ReLU
    layers.Dense(8, activation='relu'),          # segunda capa oculta: 8 neuronas con ReLU
    layers.Dense(1, activation='sigmoid'),       # capa de salida: una probabilidad entre 0 y 1
])
red.summary()
""")

md(r"""
`summary` tiene una fila por capa. La columna *Param #* dice cuántos
parámetros tiene cada una:

- Primera capa oculta: 8 entradas × 16 neuronas = 128 pesos, más 16 sesgos:
  **144**.
- Segunda capa oculta: 16 × 8 = 128 pesos, más 8 sesgos: **136**.
- Capa de salida: 8 pesos, más 1 sesgo: **9**.

En total son **289 parámetros**: los números que el entrenamiento tiene que
encontrar.

**Cómo se decide cada cosa con otra tabla**

| Decisión | Criterio |
|---|---|
| Entradas | Una por cada columna de entrada, ya convertida en número y estandarizada |
| Capas ocultas | Con tablas se empieza con una o dos capas de entre 8 y 64 neuronas con ReLU. Se agranda solo si la validación mejora |
| Capa de salida, para predecir un número | Una neurona sin función de activación |
| Capa de salida, para predecir sí o no | Una neurona con sigmoide |
| Capa de salida, para predecir entre varias clases | Una neurona por clase, con `softmax`, que reparte la probabilidad entre las clases |

### 5.4 · Compilar y entrenar

`compile` deja la red lista para entrenar. Recibe tres decisiones:

- `optimizer='adam'` es el método que corrige los pesos. Adam es una versión
  del descenso del gradiente que ajusta sola el tamaño de cada corrección. Es
  la opción de partida.
- `loss='binary_crossentropy'` es la función de pérdida: el error que el
  entrenamiento busca bajar. Esta es la que corresponde cuando la respuesta es
  sí o no. Compara la probabilidad que da la red con lo que pasó, y castiga
  más cuando la red estaba muy segura de la respuesta equivocada.
- `metrics=['accuracy']` pide una medida adicional. El **acierto**
  (*accuracy*) es la parte de las filas que la red clasifica bien.

`fit` entrena. Sus argumentos:

- `epochs=100`: recorre los datos de entrenamiento 100 veces.
- `batch_size=32`: corrige los pesos después de cada lote de 32 pacientes.
- `validation_split=0.2`: aparta el último 20 % de las filas de
  entrenamiento, 116 pacientes. La red no corrige sus pesos con ellas: sirven
  para vigilar, en cada época, cómo le va con pacientes que no usa para
  aprender. Son los **datos de validación**.
- `verbose=0`: no imprime el avance de cada época.

La función de pérdida depende de la tarea:

| Tarea | Pérdida en Keras |
|---|---|
| Predecir un número | `'mse'`, el promedio de los errores al cuadrado |
| Predecir sí o no | `'binary_crossentropy'` |
| Predecir entre varias clases | `'sparse_categorical_crossentropy'` |
""")

code(r"""
red.compile(optimizer='adam',                    # el método que corrige los pesos
            loss='binary_crossentropy',          # el error que se mide cuando la respuesta es sí o no
            metrics=['accuracy'])                # además del error, que informe el acierto
historia = red.fit(Z_ent, y_ent,
                   epochs=100,                   # recorre los datos de entrenamiento 100 veces
                   batch_size=32,                # corrige los pesos cada 32 pacientes
                   validation_split=0.2,         # aparta el último 20 % para vigilar el entrenamiento
                   verbose=0)                    # sin imprimir cada época
""")

md(r"""
`fit` devuelve la **historia** del entrenamiento: el error y el acierto de
cada época. Se usa en la sección 6.

### 5.5 · Evaluar y predecir

`evaluate` mide la red con las filas de prueba, que no participaron en el
entrenamiento ni en la validación. Devuelve el error y el acierto.

`predict` devuelve, para cada fila, la probabilidad que calcula la neurona de
salida. Para convertirla en un sí o un no se compara con un umbral: aquí, 0,5.
""")

code(r"""
error, acierto = red.evaluate(Z_pru, y_pru, verbose=0)     # el error y el acierto con pacientes que la red no vio
print('Acierto en prueba:', round(acierto, 3))

prob = red.predict(Z_pru[:5], verbose=0).ravel()           # la probabilidad de diabetes de cinco pacientes
print('Probabilidad:', prob.round(2))
print('Predicción:  ', (prob > 0.5).astype(int))           # con el umbral de 0,5
print('Real:        ', y_pru[:5].values)
""")

md(r"""
El acierto en prueba es alrededor de 0,729: la red clasifica bien a cerca del
73 % de las 192 pacientes que no vio.

A la primera paciente le da una probabilidad de 0,45, así que predice que no,
y sí tenía diabetes. El umbral de 0,5 es una decisión de la persona, como en
la clase 4 del módulo 3. En un examen médico puede convenir un umbral más
bajo, para no dejar pasar a quien sí está enferma.

### 5.6 · La misma red en una función

Para probar otras redes sin repetir estas líneas, la misma receta queda en una
función. `crear_red` recibe la lista de neuronas de cada capa oculta y
devuelve la red armada y compilada. `crear_red([16, 8])` es la red de arriba.
El entrenamiento se hace aparte, con `fit`.
""")

code(r'''
def crear_red(capas):
    """Arma y compila una red para la diabetes. `capas` es la lista de neuronas de cada capa oculta."""
    keras.utils.set_random_seed(42)
    red = keras.Sequential()
    red.add(keras.Input(shape=(8,)))
    for neuronas in capas:
        red.add(layers.Dense(neuronas, activation='relu'))
    red.add(layers.Dense(1, activation='sigmoid'))
    red.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
    return red
''')

md(r"""
### 5.7 · Cómo pedírselo a un asistente de IA

El asistente de Colab, o cualquier otro, escribe este código en segundos. Lo
que no sabe es qué red necesita el problema: eso se lo dicen ustedes. Una
instrucción completa dice cuáles son los datos, cuál es la tarea, cómo se arma
la red, cómo se entrena y qué debe entregar. Por ejemplo:

> Tengo la tabla `pacientes`, con ocho columnas numéricas de un examen médico
> y la columna `diabetes` (1 = sí, 0 = no), que es la que quiero predecir. Es
> una clasificación de sí o no.
>
> Separa el 25 % de las filas para prueba, con la misma proporción de diabetes
> en las dos partes y `random_state=42`. Estandariza las columnas con la media
> y la desviación de las filas de entrenamiento.
>
> Arma en Keras una red con dos capas ocultas, de 16 y 8 neuronas con ReLU, y
> una neurona de salida con sigmoide. Usa la pérdida `binary_crossentropy` y
> el optimizador `adam`. Entrénala 100 épocas, con lotes de 32 y el 20 % del
> entrenamiento como validación. Fija la semilla con
> `keras.utils.set_random_seed(42)`.
>
> Dibuja las curvas de error de entrenamiento y de validación, y dime el
> acierto con los datos de prueba. Comenta cada línea.

**Qué revisar en lo que devuelve**

- ¿Estandarizó con la media y la desviación del entrenamiento, y no con toda
  la tabla?
- ¿La capa de salida y la función de pérdida corresponden a la tarea? Para sí
  o no, una neurona con sigmoide y `binary_crossentropy`.
- ¿Apartó datos de validación para vigilar el entrenamiento?
- ¿Midió el acierto con los datos de prueba, que la red no vio?
- ¿Fijó la semilla, para que el resultado se pueda repetir?

Si la instrucción solo dice «hazme una red neuronal para esta tabla», el
asistente toma todas esas decisiones por ustedes, y no siempre las toma bien.
""")

# ================================================================ SECCIÓN 6 ===
md(r"""
---
## 6 · Las curvas de error y el sobreajuste

### 6.1 · La curva de error

`historia.history` guarda cuatro listas, con un valor por época: el error con
las filas de entrenamiento (`loss`), el error con las de validación
(`val_loss`) y el acierto con unas y otras (`accuracy` y `val_accuracy`).

Al dibujar los dos errores contra las épocas quedan las **curvas de error**,
que también se llaman curvas de aprendizaje. Con ellas se sabe si una red
aprendió bien, y se leen igual con cualquier red y con cualquier tabla.
""")

code(r"""
def dibujar_curvas(historia):
    h = historia.history                               # el error de cada época, guardado por fit
    epocas = range(1, len(h['loss']) + 1)
    plt.plot(epocas, h['loss'], label='entrenamiento')         # filas con las que se corrigen los pesos
    plt.plot(epocas, h['val_loss'], label='validación')        # filas apartadas: la red no aprende de ellas
    plt.xlabel('época'); plt.ylabel('error (pérdida)'); plt.legend(); plt.show()

dibujar_curvas(historia)
""")

md(r"""
**Cómo se lee.** El eje horizontal son las épocas y el vertical es el error:
más abajo es mejor.

- La curva de **entrenamiento** dice qué tan bien predice la red las filas con
  las que corrige sus pesos.
- La curva de **validación** dice qué tan bien predice filas que no usa para
  aprender. Es la que importa, porque una red se hace para predecir casos
  nuevos.

En esta red las dos curvas bajan juntas y se van aplanando: lo que la red
aprende con unas pacientes le sirve también para las otras.
""")

ejercicio(3, r"""
**Una red más grande y con más épocas, ¿predice mejor?**

**El problema.** La red de la sección 5 tiene 289 parámetros y se entrenó 100
épocas. Armen una con dos capas ocultas de 64 neuronas y entrénenla 300 épocas
con los mismos datos.

**Para responder.** ¿Qué acierto logra en entrenamiento, en validación y en
prueba? ¿Qué pasa con las dos curvas de error a lo largo de las épocas?
¿Usarían esta red?
""", r"""
La función `crear_red` de la sección 5.6 recibe la lista de capas. Miren las
curvas con `dibujar_curvas` antes de mirar el acierto.
""", r"""
# Una red con dos capas ocultas de 64 neuronas
red_grande = crear_red([64, 64])
print('parámetros:', red_grande.count_params())
# 300 épocas con los mismos datos y la misma validación
historia_grande = red_grande.fit(Z_ent, y_ent, epochs=300, batch_size=32, validation_split=0.2, verbose=0)

# Las dos curvas de error
dibujar_curvas(historia_grande)

# El acierto al final: con las filas de entrenamiento, con las de validación y con las de prueba
h = historia_grande.history
print('acierto en entrenamiento:', round(h['accuracy'][-1], 3))
print('acierto en validación:   ', round(h['val_accuracy'][-1], 3))
error_g, acierto_g = red_grande.evaluate(Z_pru, y_pru, verbose=0)
print('acierto en prueba:       ', round(acierto_g, 3))
""")

md(r"""
### 6.2 · Parar a tiempo

Una red puede aprenderse de memoria las filas de entrenamiento, con su ruido
incluido, y predecir peor las que no ha visto. A eso se le llama
**sobreajuste**. Se detecta comparando las dos curvas de error, y le puede
pasar a cualquier red con cualquier tabla.

Para detener el entrenamiento antes de que eso pase, Keras trae la **parada
temprana** (`EarlyStopping`). Vigila el error de validación en cada época y
detiene el entrenamiento cuando pasan varias épocas seguidas sin que mejore.
""")

code(r"""
parada = keras.callbacks.EarlyStopping(
    monitor='val_loss',             # vigila el error de validación
    patience=20,                    # si pasan 20 épocas sin mejorar, detiene el entrenamiento
    restore_best_weights=True)      # y deja la red con los pesos de la mejor época
""")

md(r"""
Esta celda solo define la parada: todavía no entrena nada. `patience` es
cuántas épocas se espera una mejora antes de detenerse. Con
`restore_best_weights=True`, la red vuelve a los pesos que tenía en la época
de menor error de validación.
""")

ejercicio(4, r"""
**¿En qué época había que detener el entrenamiento, y qué modelo predice
mejor?**

**El problema.** La red grande siguió entrenando después de que el error de
validación dejó de bajar. Encuentren la época con el menor error de validación
y entrenen la red de nuevo con parada temprana. Después comparen su acierto en
prueba con el de una regresión logística y el de un bosque aleatorio.

**Para responder.** ¿En qué época se detuvo y cuál fue la mejor? ¿Cuál de los
tres modelos predice mejor a las pacientes de prueba? ¿La diferencia es
grande?
""", r"""
La sección 6.2 define la parada temprana: se pasa a `fit` en `callbacks`. La
logística se entrena con los datos estandarizados; el bosque no lo necesita.
""", r"""
# La red grande otra vez, ahora con la parada temprana de la sección 6.2
red_parada = crear_red([64, 64])
historia_parada = red_parada.fit(Z_ent, y_ent, epochs=300, batch_size=32, validation_split=0.2,
                                 callbacks=[parada], verbose=0)

# En qué época se detuvo, y cuál fue la de menor error de validación
error_val = historia_parada.history['val_loss']
print('se detuvo en la época:', len(error_val))
print('mejor época:', int(np.argmin(error_val)) + 1)
dibujar_curvas(historia_parada)

# El acierto en prueba de la red, que quedó con los pesos de la mejor época
error_p, acierto_p = red_parada.evaluate(Z_pru, y_pru, verbose=0)
print('red con parada temprana | acierto en prueba:', round(acierto_p, 3))

# Una regresión logística, con los datos estandarizados
logistica = LogisticRegression(max_iter=1000).fit(Z_ent, y_ent)
print('regresión logística     | acierto en prueba:', round(logistica.score(Z_pru, y_pru), 3))

# Un bosque aleatorio de 300 árboles, con los datos sin estandarizar
bosque = RandomForestClassifier(n_estimators=300, random_state=42).fit(X_ent, y_ent)
print('bosque aleatorio        | acierto en prueba:', round(bosque.score(X_pru, y_pru), 3))
""")

# ================================================================ SECCIÓN 7 ===
md(r"""
---
## 7 · Una red para imágenes

Hasta aquí la red recibió tablas: cada fila era una paciente y cada columna,
una medida. Una red también puede recibir imágenes, si antes se convierten en
números.

**Qué es una imagen para un modelo.** Una imagen digital es una cuadrícula de
puntos, los **píxeles**. En una imagen en blanco y negro, cada píxel es un
número de 0 a 255 que dice qué tan claro es ese punto: 0 es negro, 255 es
blanco y los valores intermedios son grises. Una imagen es entonces una tabla
de números, con tantas filas y columnas como píxeles tenga de alto y de ancho.
En una imagen a color, cada píxel lleva tres números: cuánto rojo, cuánto
verde y cuánto azul.

Esto vale para cualquier imagen: la foto de un núcleo de roca, la radiografía
de una soldadura o lo que graba la cámara de una planta. Para un modelo, todas
son tablas de números.

**El caso.** MNIST es el conjunto de datos más usado para aprender redes
neuronales. Son 70.000 dígitos escritos a mano por empleados de la oficina del
censo y por estudiantes de secundaria de Estados Unidos. Se reunieron en los
años noventa para enseñar a las máquinas a leer códigos postales en los sobres
y cifras en los cheques. Cada fila es **una imagen** de 28 por 28 píxeles, con
su respuesta: el dígito que la persona escribió, de 0 a 9.

**La pregunta del caso.** Dada la imagen, ¿qué dígito es?

### 7.1 · Cargar las imágenes

Keras trae MNIST ya separado: 60.000 imágenes para entrenar y 10.000 para
probar. La primera vez las descarga de internet y tarda unos segundos.

`img_ent` e `img_pru` son las imágenes. `dig_ent` y `dig_pru` son las
respuestas: el dígito de cada imagen.
""")

code(r"""
# Keras trae MNIST: 60.000 imágenes para entrenar y 10.000 para probar
(img_ent, dig_ent), (img_pru, dig_pru) = keras.datasets.mnist.load_data()

print(img_ent.shape, img_pru.shape)    # cuántas imágenes, y su alto y su ancho en píxeles
print(dig_ent[:10])                    # la respuesta de las diez primeras: qué dígito es
""")

md(r"""
`img_ent` tiene 60.000 imágenes, cada una de 28 filas por 28 columnas de
píxeles. `dig_ent` guarda la respuesta de cada una: la primera imagen es un 5,
la segunda un 0 y la tercera un 4.

### 7.2 · Mirar una imagen

Antes de entrenar conviene mirar los datos, igual que con una tabla. La
primera celda imprime un recorte de la primera imagen como lo que es: una
tabla de números. La segunda dibuja esos mismos números como brillos.
""")

code(r"""
# La primera imagen de entrenamiento y su respuesta
imagen = img_ent[0]
print('Es un', dig_ent[0])
# Un recorte de la imagen, como números: las filas 5 a 12 y las columnas 6 a 20
print(imagen[5:13, 6:21])
""")

md(r"""
Los ceros son el fondo negro. Los números altos, cercanos a 255, son el trazo
blanco del dígito.
""")

code(r"""
# La misma imagen, dibujada: cada número es el brillo de un píxel
plt.imshow(imagen, cmap='gray')
plt.title('Es un ' + str(dig_ent[0]))
plt.axis('off')
plt.show()
""")

code(r"""
# Las diez primeras imágenes, con su respuesta encima
fig, ejes = plt.subplots(1, 10, figsize=(12, 1.6))
for i in range(10):
    ejes[i].imshow(img_ent[i], cmap='gray')     # la imagen número i
    ejes[i].set_title(str(dig_ent[i]))          # su respuesta
    ejes[i].axis('off')                         # sin ejes ni marcas
plt.show()
""")

md(r"""
La misma cifra se escribe de muchas maneras. Por eso no sirve una regla fija
del tipo «si este píxel es blanco, es un 1»: hace falta un modelo que aprenda
de muchos ejemplos.

### 7.3 · Configurar la entrada: aplanar y escalar

Una capa densa recibe **una fila de números**: una entrada por columna, como
en la tabla de diabetes. Una imagen de 28 por 28 no tiene esa forma, así que
se preparan dos cosas.

- **Aplanar.** Las 28 filas de la imagen se ponen una a continuación de la
  otra, y queda una sola fila de 28 × 28 = 784 números. Cada píxel pasa a ser
  una columna, y la red tendrá 784 entradas. `reshape` hace ese cambio de
  forma sin tocar los valores.
- **Escalar.** Los píxeles van de 0 a 255. Al dividirlos entre 255 quedan
  entre 0 y 1. La razón es la misma por la que se estandarizó la tabla de
  diabetes: la red corrige sus pesos con pasos pequeños y aprende mal con
  entradas de valores grandes.

Lo mismo se hace con cualquier imagen que vaya a una red densa. Una foto de
100 por 100 píxeles pasa a ser una fila de 10.000 columnas.
""")

code(r"""
# Aplanar: cada imagen de 28 x 28 pasa a ser una fila de 784 columnas
P_ent = img_ent.reshape(60000, 784)
P_pru = img_pru.reshape(10000, 784)

# Escalar: los píxeles van de 0 a 255; al dividir entre 255 quedan entre 0 y 1
P_ent = P_ent / 255
P_pru = P_pru / 255

print(P_ent.shape, P_ent.min(), P_ent.max())
""")

md(r"""
Ahora cada imagen es una fila de 784 columnas, con valores entre 0 y 1.

Al aplanar se pierde algo: la red ya no sabe qué píxeles eran vecinos. Para
estos dígitos alcanza. Las redes diseñadas para imágenes, que se llaman
convolucionales, sí aprovechan esa vecindad.

### 7.4 · La red

Son las mismas tres decisiones de siempre, con otra entrada y otra salida.

- **La capa de entrada:** 784 entradas, una por píxel.
- **Las capas ocultas:** una capa de 128 neuronas con ReLU, como punto de
  partida.
- **La capa de salida:** la respuesta es una de diez clases, los dígitos del 0
  al 9. Por eso la salida tiene **10 neuronas con softmax**, una por dígito.
  Softmax convierte las diez sumas ponderadas en diez probabilidades que
  suman 1.

La función de pérdida también cambia. Con una respuesta de sí o no se usó
`binary_crossentropy`. Con una de varias clases se usa
`sparse_categorical_crossentropy`: es la misma entropía cruzada, para
respuestas que vienen como el número de la clase (0, 1, 2…).

El entrenamiento son 5 épocas, en lotes de 128 imágenes, y aparta el último
10 % de las imágenes para validación. En el procesador de Colab tarda menos de
un minuto.
""")

code(r"""
keras.utils.set_random_seed(42)
red_img = keras.Sequential([
    keras.Input(shape=(784,)),                  # 784 entradas: una por píxel
    layers.Dense(128, activation='relu'),       # una capa oculta de 128 neuronas con ReLU
    layers.Dense(10, activation='softmax'),     # 10 salidas: una probabilidad por dígito
])
red_img.compile(optimizer='adam',
                loss='sparse_categorical_crossentropy',    # la respuesta es una de varias clases
                metrics=['accuracy'])
historia_img = red_img.fit(P_ent, dig_ent, epochs=5, batch_size=128,
                           validation_split=0.1, verbose=0)

error, acierto = red_img.evaluate(P_pru, dig_pru, verbose=0)
print('Parámetros:', red_img.count_params())
print('Acierto en prueba:', round(acierto, 3))
""")

md(r"""
La red tiene 101.770 parámetros: 784 × 128 + 128 = 100.480 en la capa oculta y
128 × 10 + 10 = 1.290 en la salida. La red de diabetes tenía 289. Con
imágenes, la cantidad de entradas hace crecer la red muy rápido, y por eso las
redes para imágenes grandes se entrenan con GPU.

El acierto en prueba es alrededor de 0,973: de las 10.000 imágenes que no vio,
la red falla unas 270.

Las curvas de error se leen igual que en la sección 6.
""")

code(r"""
# El error de entrenamiento y el de validación, época por época
dibujar_curvas(historia_img)
""")

md(r"""
### 7.5 · Predecir una imagen

Por cada imagen, `predict` entrega diez probabilidades: una por dígito. La
predicción de la red es el dígito con la probabilidad más alta, que se obtiene
con `argmax`.
""")

code(r"""
prob = red_img.predict(P_pru[:1], verbose=0)[0]    # diez probabilidades: una por dígito
print(prob.round(2))
print('La red dice:', prob.argmax(), '| Era:', dig_pru[0])
""")

code(r"""
# La imagen a la izquierda y sus diez probabilidades a la derecha
fig, (izq, der) = plt.subplots(1, 2, figsize=(9, 3))
izq.imshow(img_pru[0], cmap='gray')             # la primera imagen de prueba
izq.set_title('Era un ' + str(dig_pru[0]))
izq.axis('off')
der.bar(range(10), prob)                        # una barra por dígito
der.set_xticks(range(10))
der.set_xlabel('dígito')
der.set_ylabel('probabilidad')
plt.show()
""")

md(r"""
Cuando la red está segura, una barra se lleva casi toda la probabilidad.
Cuando duda entre dos dígitos, por ejemplo un 4 y un 9, la probabilidad se
reparte entre los dos. Mirar esas probabilidades dice más que mirar solo la
predicción.

### 7.6 · Una función para probar redes

Para los ejercicios, la misma receta queda en una función. `crear_red_img`
recibe la lista de neuronas de cada capa oculta y la tasa de aprendizaje, y
devuelve la red armada y compilada. `crear_red_img([128])` es la red de la
sección 7.4. El entrenamiento se hace aparte, con `fit`.

La **tasa de aprendizaje** es el tamaño del paso con que se corrigen los pesos
después de cada lote. Hasta ahora se usó la que Adam trae por defecto: 0,001.
Para cambiarla, el optimizador se escribe completo:
`keras.optimizers.Adam(learning_rate=...)`.
""")

code(r"""
def crear_red_img(capas, tasa=0.001):
    keras.utils.set_random_seed(42)
    red = keras.Sequential([keras.Input(shape=(784,))])
    for n in capas:
        red.add(layers.Dense(n, activation='relu'))        # una capa oculta por cada número de la lista
    red.add(layers.Dense(10, activation='softmax'))
    red.compile(optimizer=keras.optimizers.Adam(learning_rate=tasa),    # la tasa de aprendizaje
                loss='sparse_categorical_crossentropy', metrics=['accuracy'])
    return red
""")

ejercicio(5, r"""
**¿Qué pasa si la tasa de aprendizaje es muy baja o muy alta?**

**El problema.** La red de la sección 7.4 corrige sus pesos con una tasa de
aprendizaje de 0,001. Entrenen la misma red, de una capa oculta de 128
neuronas, con una tasa de 0,00001 y con una de 0,5. Usen las mismas
condiciones: 5 épocas, lotes de 128 imágenes y 10 % para validación.

**Para responder.** ¿Qué acierto logra cada una de las tres en prueba? ¿Cómo
baja el error época por época en cada caso? ¿Cuál escogerían y por qué?
""", r"""
`crear_red_img` recibe la tasa de aprendizaje como segundo dato. Guarden la
historia de cada entrenamiento y dibujen las tres pérdidas en el mismo
gráfico.
""", r"""
# La misma red de una capa de 128 neuronas, con tres tasas de aprendizaje
for nombre, tasa in [('0,00001', 0.00001), ('0,001', 0.001), ('0,5', 0.5)]:
    red_t = crear_red_img([128], tasa)
    historia_t = red_t.fit(P_ent, dig_ent, epochs=5, batch_size=128, validation_split=0.1, verbose=0)
    # El error de entrenamiento, época por época
    perdida = historia_t.history['loss']
    plt.plot(range(1, 6), perdida, marker='o', label='tasa ' + nombre)
    # El acierto con las imágenes de prueba
    error_t, acierto_t = red_t.evaluate(P_pru, dig_pru, verbose=0)
    print('tasa', nombre, '| error por época:', [round(v, 2) for v in perdida], '| acierto en prueba:', round(acierto_t, 3))
plt.xlabel('época'); plt.ylabel('error (pérdida)'); plt.legend(); plt.show()
""")

ejercicio(6, r"""
**¿Cuántas neuronas necesita la red para leer los dígitos?**

**El problema.** Prueben cuatro arquitecturas con las mismas imágenes: una
capa oculta de 8 neuronas, una de 32, una de 128, y dos capas de 256 y 128
neuronas. Entrenen cada una 5 épocas, con la tasa de aprendizaje de 0,001.

**Para responder.** ¿Cuántos parámetros tiene cada red? ¿Qué acierto logra
cada una en entrenamiento y en prueba? ¿Desde qué tamaño deja de valer la pena
agrandarla?
""", r"""
`crear_red_img` recibe la lista de capas: `[8]` es una capa de 8 neuronas y
`[256, 128]` son dos capas. `count_params()` da los parámetros de una red.
Reúnan los resultados en una tabla para compararlos.
""", r"""
# Cuatro arquitecturas: de una capa de 8 neuronas a dos capas de 256 y 128
filas = []
for capas in [[8], [32], [128], [256, 128]]:
    red_n = crear_red_img(capas)
    historia_n = red_n.fit(P_ent, dig_ent, epochs=5, batch_size=128, validation_split=0.1, verbose=0)
    # El acierto con las imágenes de prueba
    error_n, acierto_n = red_n.evaluate(P_pru, dig_pru, verbose=0)
    # Una fila de la tabla por cada red
    filas.append({'capas ocultas': str(capas),
                  'parametros': red_n.count_params(),
                  'acierto en entrenamiento': round(historia_n.history['accuracy'][-1], 3),
                  'acierto en prueba': round(acierto_n, 3)})
# La tabla con las cuatro redes
print(pd.DataFrame(filas).to_string(index=False))
""")

ejercicio(7, r"""
**Con imágenes, ¿la red acierta más que los modelos del módulo 3?**

**El problema.** Entrenen una regresión logística y un bosque aleatorio con
las mismas 60.000 filas de 784 columnas, y comparen su acierto en prueba con
el de la red de la sección 7.4.

**Para responder.** ¿Cuál de los tres acierta más en prueba? ¿Cuántas de las
10.000 imágenes falla cada uno? ¿Se parece a lo que pasó con la tabla de
diabetes en el ejercicio 4?
""", r"""
Son los mismos modelos de scikit-learn del módulo 3, y reciben `P_ent` y
`dig_ent` igual que la red. Con tantas filas y columnas pueden tardar: el
bosque acepta `n_jobs=-1` para usar todos los núcleos del procesador.
""", r"""
# La regresión logística, con las mismas 60.000 filas de 784 columnas.
# tol hace que se detenga antes, cuando ya casi no mejora: así entrena en segundos
logistica_img = LogisticRegression(max_iter=1000, tol=0.001).fit(P_ent, dig_ent)
acierto_log = logistica_img.score(P_pru, dig_pru)

# Un bosque aleatorio de 100 árboles; n_jobs=-1 usa todos los núcleos del procesador
bosque_img = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1).fit(P_ent, dig_ent)
acierto_bos = bosque_img.score(P_pru, dig_pru)

# La red de la sección 7.4, ya entrenada
error_red, acierto_red = red_img.evaluate(P_pru, dig_pru, verbose=0)

# El acierto de cada modelo y cuántas de las 10.000 imágenes de prueba falla
for nombre, a in [('regresión logística', acierto_log), ('bosque aleatorio', acierto_bos), ('red de 128 neuronas', acierto_red)]:
    print(nombre, '| acierto en prueba:', round(a, 3), '| imágenes que falla:', round((1 - a) * 10000))
""")

# =================================================================== CIERRE ===
md(r"""
---
## Lo que vimos hoy

| Pieza | Qué es | En Keras |
|---|---|---|
| Entrada | El valor de una columna en una fila | `keras.Input(shape=(8,))` |
| Neurona | Una suma ponderada de sus entradas, más un sesgo, y una función de activación | Cada unidad de una capa `Dense` |
| Capa densa | Neuronas que reciben todas las salidas de la capa anterior | `layers.Dense(16, activation='relu')` |
| Función de activación | Lo que le da a la red la no linealidad | `'relu'` en las capas ocultas; `'sigmoid'` en la salida de sí o no |
| Función de pérdida | El error que el entrenamiento busca bajar | `loss='binary_crossentropy'` |
| Optimizador | El método que corrige los pesos | `optimizer='adam'` |
| Época y lote | Una pasada por los datos, y el grupo de filas de cada corrección | `epochs=100, batch_size=32` |
| Datos de validación | Filas apartadas para vigilar el entrenamiento | `validation_split=0.2` |
| Parada temprana | Detiene el entrenamiento cuando la validación deja de mejorar | `keras.callbacks.EarlyStopping` |
| Tasa de aprendizaje | El tamaño del paso con que se corrigen los pesos | `keras.optimizers.Adam(learning_rate=0.001)` |
| Imagen | Una tabla de píxeles; para una red densa se aplana en una fila y se escala entre 0 y 1 | `img_ent.reshape(60000, 784) / 255` |
| Salida de varias clases | Una neurona por clase con softmax, que entrega una probabilidad por clase | `layers.Dense(10, activation='softmax')` y `loss='sparse_categorical_crossentropy'` |

## Lo que calcula la máquina y lo que deciden ustedes

| Python, o un asistente de IA | Ustedes |
|---|---|
| Escribe el código de Keras y entrena la red | Deciden si el problema necesita una red o si basta un modelo más simple |
| Ajusta cientos o miles de pesos para que el error baje | Deciden la capa de salida y la función de pérdida que corresponden a la tarea |
| Entrena todas las épocas que se le pidan | Miran las curvas de error y deciden cuándo detener el entrenamiento |
| Entrena con la tasa de aprendizaje y el tamaño de red que se le pidan | Prueban varias opciones y se quedan con la red más pequeña que predice bien |
| Entrega un acierto | Lo comparan con el de los modelos del módulo 3 y eligen el umbral |
""")


# ================================================================ ESCRIBIR ===
def _cuaderno(celdas):
    return {"cells": celdas,
            "metadata": {"kernelspec": {"display_name": "Python 3",
                                        "language": "python",
                                        "name": "python3"},
                         "language_info": {"name": "python"},
                         "colab": {"provenance": []}},
            "nbformat": 4, "nbformat_minor": 5}


def _escribir(celdas, ruta):
    for i, c in enumerate(celdas):
        c["id"] = f"c{i:03d}"
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(_cuaderno(celdas), f, ensure_ascii=False, indent=1)
        f.write("\n")


_escribir(clase, NOMBRE)
print(f"escrito {NOMBRE}: {len(clase)} celdas")
if len(sys.argv) > 1:
    _escribir(resuelto, sys.argv[1])
    print(f"escrita la copia resuelta en {sys.argv[1]}")
