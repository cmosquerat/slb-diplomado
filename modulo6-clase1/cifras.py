"""
Machine Learning for Petroleum Engineers Using Python
Modulo 6 - Clase 1: todas las cifras de la presentación y del cuaderno.

Cada número que aparece en una lámina sale de aquí. El cuaderno repite los
mismos pasos con el mismo código, así que debe dar los mismos resultados.
Una red empieza con pesos al azar: con otra versión de Keras u otra máquina,
los decimales pueden cambiar un poco. Por eso las láminas dicen "alrededor de".

Uso:  python3 cifras.py          (necesita pandas, scikit-learn y tensorflow)
"""

import os
from pathlib import Path

os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "3")

import keras
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.metrics import accuracy_score, r2_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

DATOS = Path(__file__).resolve().parent.parent / "datos"
SEMILLA = 42
ENTRADAS = ["embarazos", "glucosa", "presion", "pliegue", "insulina", "imc", "antecedentes", "edad"]


# ================================================================ la red
def crear_red(entradas, capas, activacion=None, salida=None):
    """Una red densa: una capa oculta por cada número de la lista `capas`."""
    red = keras.Sequential()
    red.add(keras.Input(shape=(entradas,)))
    for neuronas in capas:
        red.add(keras.layers.Dense(neuronas, activation=activacion))
    red.add(keras.layers.Dense(1, activation=salida))
    return red


# ================================================================ la onda
def onda():
    """Datos de ejemplo: 300 puntos que suben y bajan."""
    azar = np.random.default_rng(SEMILLA)
    x = np.sort(azar.uniform(-3, 3, 300))
    y = np.sin(1.6 * x) + azar.normal(0, 0.12, 300)
    return x, y


REJILLA = np.linspace(-3, 3, 121)     # donde se dibuja lo que predice cada red
ACTIVACIONES = ["relu", "tanh", "sigmoid"]


def entrenar_onda(x, y, capas, activacion, semilla=SEMILLA):
    """La red del cuaderno para la onda: 500 épocas. `capas` es un número (una capa oculta) o una lista."""
    capas = [capas] if isinstance(capas, int) else capas
    keras.utils.set_random_seed(semilla)
    red = crear_red(1, capas, activacion)
    red.compile(optimizer=keras.optimizers.Adam(learning_rate=0.01), loss="mse")
    historia = red.fit(x.reshape(-1, 1), y, epochs=500, batch_size=32, verbose=0)
    return red, historia.history["loss"]


def onda_redes(x, y):
    """La onda con redes de una capa oculta.

    Ejercicio 1: la regresión lineal.
    Ejercicio 2: sin activación (una capa de 16 neuronas y tres capas de 16) y con ReLU (16 neuronas).
    Para las láminas: ReLU, tangente hiperbólica y sigmoide, con 8 neuronas.
    """
    X = x.reshape(-1, 1)
    r2 = lambda red: float(r2_score(y, red.predict(X, verbose=0).ravel()))
    curva = lambda red: red.predict(REJILLA.reshape(-1, 1), verbose=0).ravel().tolist()
    recta = LinearRegression().fit(X, y)
    res = {"recta": {"r2": float(r2_score(y, recta.predict(X))), "curva": recta.predict(REJILLA.reshape(-1, 1)).tolist()}}
    red, _ = entrenar_onda(x, y, 16, None)
    res["sin"] = {"r2": r2(red), "curva": curva(red)}
    red, _ = entrenar_onda(x, y, [16, 16, 16], None)
    res["sin3"] = {"r2": r2(red), "curva": curva(red)}
    red, _ = entrenar_onda(x, y, 16, "relu")
    res["relu16"] = {"r2": r2(red), "curva": curva(red)}
    res["activ"] = {}
    for a in ACTIVACIONES:
        red, perdida = entrenar_onda(x, y, 8, a)
        res["activ"][a] = {"r2": r2(red), "curva": curva(red), "perdida": perdida}     # el error por época de cada una
    return res


def onda_quiebres(x, y):
    """Para la animación de «sumar quiebres»: redes con ReLU de 1, 2, 4 y 8 neuronas.

    Una red tan pequeña a veces no aprende: depende de los pesos con los que empieza.
    Por eso cada tamaño se entrena con cuatro semillas y se guarda la mejor.
    """
    X = x.reshape(-1, 1)
    res = {}
    for n in [1, 2, 4, 8]:
        intentos = []
        for semilla in [SEMILLA, 0, 1, 2]:
            red, _ = entrenar_onda(x, y, n, "relu", semilla=semilla)
            intentos.append((float(r2_score(y, red.predict(X, verbose=0).ravel())), semilla, pesos_1d(red)))
        mejor = max(intentos, key=lambda t: t[0])
        res[n] = {"r2": mejor[0], "semilla": mejor[1], "pesos": mejor[2], "todas": [t[0] for t in intentos]}
    return res


def pesos_1d(red):
    """Los pesos de una red de una entrada y una capa oculta: [peso, sesgo, peso de salida] por neurona, y el sesgo final."""
    w, b, v, c = red.get_weights()
    return {"neuronas": [[float(w[0, i]), float(b[i]), float(v[i, 0])] for i in range(len(b))], "sesgo": float(c[0])}


# ================================================================ la diabetes
def diabetes():
    return pd.read_csv(DATOS / "diabetes_pima.csv")


def partir(T):
    """75 % para entrenar y 25 % para probar, con la misma proporción de diabetes en las dos partes."""
    X_ent, X_pru, y_ent, y_pru = train_test_split(T[ENTRADAS], T["diabetes"], test_size=0.25, random_state=SEMILLA, stratify=T["diabetes"])
    escala = StandardScaler().fit(X_ent)
    return X_ent, X_pru, y_ent, y_pru, escala


def crear_clasificador(capas):
    """La red del cuaderno para la diabetes: capas ocultas con ReLU y una neurona de salida con sigmoide."""
    keras.utils.set_random_seed(SEMILLA)
    red = keras.Sequential()
    red.add(keras.Input(shape=(len(ENTRADAS),)))
    for neuronas in capas:
        red.add(keras.layers.Dense(neuronas, activation="relu"))
    red.add(keras.layers.Dense(1, activation="sigmoid"))
    red.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
    return red


def diabetes_modelos(T):
    """La red base (sección 5), la red grande (ejercicio 3), la parada temprana (ejercicio 4) y los modelos del módulo 3."""
    X_ent, X_pru, y_ent, y_pru, escala = partir(T)
    Z_ent, Z_pru = escala.transform(X_ent), escala.transform(X_pru)
    y_ent, y_pru = np.asarray(y_ent), np.asarray(y_pru)
    res = {"n_ent": len(X_ent), "n_pru": len(X_pru), "n_val": len(X_ent) - int(len(X_ent) * 0.8),
           "media": escala.mean_.tolist(), "desv": escala.scale_.tolist()}
    acierto = lambda red, Z, y: float(accuracy_score(y, red.predict(Z, verbose=0).ravel() > 0.5))

    logistica = LogisticRegression(max_iter=1000).fit(Z_ent, y_ent)
    res["logistica"] = float(logistica.score(Z_pru, y_pru))
    bosque = RandomForestClassifier(n_estimators=300, random_state=SEMILLA).fit(X_ent, y_ent)
    res["bosque"] = float(bosque.score(X_pru, y_pru))

    # sección 5: dos capas ocultas, de 16 y 8 neuronas, 100 épocas
    red = crear_clasificador([16, 8])
    h = red.fit(Z_ent, y_ent, epochs=100, batch_size=32, validation_split=0.2, verbose=0).history
    res["base"] = {"hist": h, "pru": acierto(red, Z_pru, y_pru), "parametros": int(red.count_params()),
                   "prob": red.predict(Z_pru[:5], verbose=0).ravel().tolist(), "real": y_pru[:5].tolist()}

    # ejercicio 3: dos capas de 64 neuronas, 300 épocas
    red = crear_clasificador([64, 64])
    h = red.fit(Z_ent, y_ent, epochs=300, batch_size=32, validation_split=0.2, verbose=0).history
    res["grande"] = {"hist": h, "pru": acierto(red, Z_pru, y_pru), "parametros": int(red.count_params())}

    # ejercicio 4: la misma red grande, con parada temprana
    red = crear_clasificador([64, 64])
    parada = keras.callbacks.EarlyStopping(monitor="val_loss", patience=20, restore_best_weights=True)
    h = red.fit(Z_ent, y_ent, epochs=300, batch_size=32, validation_split=0.2, callbacks=[parada], verbose=0).history
    res["parada"] = {"hist": h, "pru": acierto(red, Z_pru, y_pru), "epocas": len(h["loss"]), "mejor": int(np.argmin(h["val_loss"])) + 1}

    # sin estandarizar: la red base con las columnas en sus unidades
    red = crear_clasificador([16, 8])
    h = red.fit(np.asarray(X_ent, dtype="float32"), y_ent, epochs=100, batch_size=32, validation_split=0.2, verbose=0).history
    res["sin_escala"] = {"pru": acierto(red, np.asarray(X_pru, dtype="float32"), y_pru), "error1": float(h["loss"][0]), "error100": float(h["loss"][-1])}
    return res


# ================================================================ MNIST: una red para imágenes
TASAS = [0.00001, 0.001, 0.5]
TAMANOS = [[8], [32], [128], [256, 128]]
EPOCAS_IMG = 5


def mnist():
    """70.000 dígitos escritos a mano, de 28 x 28 píxeles. Keras los descarga la primera vez."""
    (img_ent, dig_ent), (img_pru, dig_pru) = keras.datasets.mnist.load_data()
    P_ent = img_ent.reshape(60000, 784) / 255
    P_pru = img_pru.reshape(10000, 784) / 255
    return img_ent, dig_ent, img_pru, dig_pru, P_ent, P_pru


def crear_red_img(capas, tasa=0.001):
    """La red de la sección 7: 784 entradas, capas ocultas con ReLU y 10 salidas con softmax."""
    keras.utils.set_random_seed(SEMILLA)
    red = keras.Sequential([keras.Input(shape=(784,))])
    for n in capas:
        red.add(keras.layers.Dense(n, activation="relu"))
    red.add(keras.layers.Dense(10, activation="softmax"))
    red.compile(optimizer=keras.optimizers.Adam(learning_rate=tasa), loss="sparse_categorical_crossentropy", metrics=["accuracy"])
    return red


def mnist_modelos():
    """La red base (sección 7.4), las tres tasas de aprendizaje (ejercicio 5), los cuatro tamaños (ejercicio 6) y los modelos del módulo 3 (ejercicio 7)."""
    import time
    import warnings
    img_ent, dig_ent, img_pru, dig_pru, P_ent, P_pru = mnist()
    res = {"n_ent": len(P_ent), "n_pru": len(P_pru), "n_val": int(len(P_ent) * 0.1)}
    entrenar = lambda red: red.fit(P_ent, dig_ent, epochs=EPOCAS_IMG, batch_size=128, validation_split=0.1, verbose=0).history

    red = crear_red_img([128])
    h = entrenar(red)
    prob = red.predict(P_pru, verbose=0)
    pred = prob.argmax(1)
    res["base"] = {"hist": h, "pru": float((pred == dig_pru).mean()), "parametros": int(red.count_params()),
                   "errores": int((pred != dig_pru).sum()), "prob": prob, "pred": pred}

    res["tasas"] = []
    for tasa in TASAS:
        red = crear_red_img([128], tasa)
        h = entrenar(red)
        res["tasas"].append({"tasa": tasa, "hist": h, "pru": float(red.evaluate(P_pru, dig_pru, verbose=0)[1])})

    res["tamanos"] = []
    for capas in TAMANOS:
        red = crear_red_img(capas)
        t0 = time.time()
        h = entrenar(red)
        res["tamanos"].append({"capas": capas, "hist": h, "segundos": time.time() - t0, "parametros": int(red.count_params()),
                               "pru": float(red.evaluate(P_pru, dig_pru, verbose=0)[1])})

    with warnings.catch_warnings(record=True) as avisos:
        warnings.simplefilter("always")
        t0 = time.time()
        logistica = LogisticRegression(max_iter=1000, tol=0.001).fit(P_ent, dig_ent)
        res["logistica"] = float(logistica.score(P_pru, dig_pru))
        res["logistica_seg"] = time.time() - t0
        res["logistica_avisos"] = [str(a.message)[:80] for a in avisos]
    t0 = time.time()
    bosque = RandomForestClassifier(n_estimators=100, random_state=SEMILLA, n_jobs=-1).fit(P_ent, dig_ent)
    res["bosque"] = float(bosque.score(P_pru, dig_pru))
    res["bosque_seg"] = time.time() - t0
    return res, (img_ent, dig_ent, img_pru, dig_pru)


def imprimir_mnist():
    f3 = lambda v: f"{v:.3f}"
    M, (img_ent, dig_ent, img_pru, dig_pru) = mnist_modelos()
    print("\n=== MNIST:", img_ent.shape, img_pru.shape, "| primeras respuestas:", dig_ent[:10].tolist())
    b = M["base"]
    print("sección 7.4 | red [128]: parámetros", b["parametros"], "| entrenamiento", f3(b["hist"]["accuracy"][-1]), "| validación", f3(b["hist"]["val_accuracy"][-1]),
          "| prueba", f3(b["pru"]), "| errores en prueba", b["errores"])
    print("sección 7.5 | primera imagen de prueba:", b["prob"][0].round(2).tolist(), "| dice", int(b["pred"][0]), "| era", int(dig_pru[0]))
    for t in M["tasas"]:
        print(f"ejercicio 5 | tasa {t['tasa']}: pérdida por época {[round(v, 3) for v in t['hist']['loss']]} | validación {f3(t['hist']['val_accuracy'][-1])} | prueba {f3(t['pru'])}")
    for t in M["tamanos"]:
        print(f"ejercicio 6 | capas {t['capas']}: parámetros {t['parametros']} | entrenamiento {f3(t['hist']['accuracy'][-1])} | validación {f3(t['hist']['val_accuracy'][-1])} | prueba {f3(t['pru'])} | {t['segundos']:.0f} s")
    print("ejercicio 7 | regresión logística:", f3(M["logistica"]), f"({M['logistica_seg']:.0f} s; avisos: {M['logistica_avisos']})", "| bosque aleatorio:", f3(M["bosque"]), f"({M['bosque_seg']:.0f} s)")


# ================================================================ impresión
if __name__ == "__main__":
    f3 = lambda v: f"{v:.3f}"
    print("versiones: keras", keras.__version__, "| pandas", pd.__version__)
    if "--mnist" in os.sys.argv:
        imprimir_mnist()
        raise SystemExit

    if "--diabetes" not in os.sys.argv:
        x, y = onda()
        print("\n=== La onda (datos de ejemplo): 300 puntos")
        O = onda_redes(x, y)
        print("ejercicio 1 | regresión lineal:", f3(O["recta"]["r2"]))
        print("ejercicio 2 | sin activación, 16 neuronas:", f3(O["sin"]["r2"]), "| sin activación, tres capas de 16:", f3(O["sin3"]["r2"]), "| ReLU, 16 neuronas:", f3(O["relu16"]["r2"]))
        print("láminas | 8 neuronas:", {a: round(O["activ"][a]["r2"], 3) for a in ACTIVACIONES})
        Q = onda_quiebres(x, y)
        for n, q in Q.items():
            print(f"animación | {n} neuronas: R2 {f3(q['r2'])} (semilla {q['semilla']}; las cuatro: {' '.join(f3(v) for v in q['todas'])})")

    T = diabetes()
    print("\n=== La diabetes:", T.shape, "| con diabetes:", int(T["diabetes"].sum()), f"({T['diabetes'].mean() * 100:.1f} %)", "| filas repetidas:", int(T.duplicated().sum()))
    print(T.describe().round(1).T[["min", "50%", "max"]].to_string())
    print("ceros por columna:", (T[ENTRADAS] == 0).sum().to_dict())
    M = diabetes_modelos(T)
    print("entrenamiento", M["n_ent"], "| validación", M["n_val"], "| prueba", M["n_pru"])
    print("regresión logística:", f3(M["logistica"]), "| bosque aleatorio:", f3(M["bosque"]))
    ep = lambda h, e: f"{h['loss'][e - 1]:.3f} / {h['val_loss'][e - 1]:.3f}"
    b, g, p = M["base"], M["grande"], M["parada"]
    print("red base (16 y 8 neuronas):", b["parametros"], "parámetros | acierto en prueba", f3(b["pru"]),
          "| entrenamiento", f3(b["hist"]["accuracy"][-1]), "| validación", f3(b["hist"]["val_accuracy"][-1]))
    print("   error entrenamiento / validación:", {e: ep(b["hist"], e) for e in [1, 5, 10, 25, 50, 100]}, "| menor error de validación en la época", int(np.argmin(b["hist"]["val_loss"])) + 1)
    print("   probabilidad de las 5 primeras pacientes de prueba:", [round(v, 2) for v in b["prob"]], "| real:", b["real"])
    print("red grande (64 y 64 neuronas):", g["parametros"], "parámetros | acierto en prueba", f3(g["pru"]),
          "| entrenamiento", f3(g["hist"]["accuracy"][-1]), "| validación", f3(g["hist"]["val_accuracy"][-1]))
    print("   error entrenamiento / validación:", {e: ep(g["hist"], e) for e in [1, 10, 25, 50, 100, 200, 300]}, "| menor error de validación en la época", int(np.argmin(g["hist"]["val_loss"])) + 1)
    print("red grande con parada temprana: paró en la época", p["epocas"], "| mejor época", p["mejor"], "| acierto en prueba", f3(p["pru"]))
    print("red base sin estandarizar: acierto en prueba", f3(M["sin_escala"]["pru"]), "| error en la época 1:", round(M["sin_escala"]["error1"], 2), "| en la 100:", round(M["sin_escala"]["error100"], 3))

    if "--diabetes" not in os.sys.argv:
        imprimir_mnist()
