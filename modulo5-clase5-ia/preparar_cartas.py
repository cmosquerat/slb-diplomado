"""Genera las 24 cartas dinamométricas INVENTADAS de la clase 5 del Módulo 5 (parte 4, imágenes).

No son datos de campo: cada carta se dibuja a partir de la forma de libro de texto de su clase
(carta de fondo de una bomba de varillas), con variaciones de carrera, de carga, de ruido y una
leve inclinación. Cuatro clases, seis cartas por clase:
  normal                       casi un paralelogramo: sube la carga, se queda arriba, baja, se queda abajo
  golpe de fluido              en la bajada la carga sigue alta y cae de golpe tarde: falta la esquina de abajo a la derecha
  interferencia de gas         en la bajada la carga cae poco a poco, en curva, desde arriba a la derecha
  fuga en la válvula viajera   en la subida la carga sube despacio, el techo es redondo y baja antes del final

Uso: python preparar_cartas.py   (escribe en ../datos/cartas_dinamometricas/)
"""
from pathlib import Path
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

SALIDA = Path(__file__).resolve().parent.parent / "datos" / "cartas_dinamometricas"
CLASES = ["normal", "golpe de fluido", "interferencia de gas", "fuga en la válvula viajera"]
POR_CLASE = 6
rng = np.random.default_rng(19)


def tramo(a, b, n=40):
    """Puntos en línea recta de a a b."""
    t = np.linspace(0, 1, n)[:, None]
    return (1 - t) * np.array(a) + t * np.array(b)


def contorno(clase, e):
    """La forma en coordenadas de 0 a 1 (x = posición, y = carga). e = lo que se estiran las varillas."""
    if clase == "normal":
        partes = [tramo((0, 0), (e, 1)), tramo((e, 1), (1, 1), 80),
                  tramo((1, 1), (1 - e, 0)), tramo((1 - e, 0), (0, 0), 80)]
    elif clase == "golpe de fluido":
        xp = rng.uniform(0.42, 0.58)                       # dónde el émbolo pega contra el líquido
        partes = [tramo((0, 0), (e, 1)), tramo((e, 1), (1, 1), 80),
                  tramo((1, 1), (1 - e * 0.3, 0.92), 10),
                  tramo((1 - e * 0.3, 0.92), (xp + 0.05, 0.82), 60),   # baja con la carga todavía alta
                  tramo((xp + 0.05, 0.82), (xp - 0.03, 0.02), 30),     # cae de golpe
                  tramo((xp - 0.03, 0.02), (0, 0), 60)]
    elif clase == "interferencia de gas":
        x0 = rng.uniform(0.22, 0.34)                       # donde termina la caída en curva
        t = np.linspace(0, 1, 90)
        xs = 1 - t * (1 - x0)
        ys = (1 - t) ** rng.uniform(1.7, 2.2)              # cae poco a poco, en curva
        partes = [tramo((0, 0), (e, 1)), tramo((e, 1), (1, 1), 80),
                  np.column_stack([xs, ys]), tramo((x0, 0), (0, 0), 40)]
    else:  # fuga en la válvula viajera
        xm = rng.uniform(0.38, 0.5)                        # donde por fin llega a la carga completa
        fin = rng.uniform(0.55, 0.7)                       # la carga que queda al final de la subida
        x = np.linspace(0, 1, 140)
        sube = np.where(x < xm, 1 - (1 - x / xm) ** 2, 1.0)
        baja = np.where(x > 0.62, 1 - (1 - fin) * np.clip((x - 0.62) / 0.38, 0, None) ** 1.6, 1.0)
        y = np.minimum(sube, baja) * 0.92
        partes = [np.column_stack([x, y]), tramo((1, y[-1]), (1 - e * 0.6, 0)), tramo((1 - e * 0.6, 0), (0, 0), 80)]
    return np.vstack(partes)


def dibujar(clase, ruta):
    e = rng.uniform(0.06, 0.13)
    p = contorno(clase, e)
    ang = np.deg2rad(rng.uniform(-4, 4))                   # leve inclinación de la forma
    c = p - 0.5
    p = np.column_stack([c[:, 0] * np.cos(ang) - c[:, 1] * np.sin(ang),
                         c[:, 0] * np.sin(ang) + c[:, 1] * np.cos(ang)]) + 0.5
    p = p + rng.normal(0, 0.01, p.shape)                   # ruido del sensor
    carrera = rng.uniform(64, 144)                         # pulgadas
    fmin, rango = rng.uniform(1500, 4000), rng.uniform(5000, 10000)   # libras
    x, y = p[:, 0] * carrera, fmin + p[:, 1] * rango
    fig, ax = plt.subplots(figsize=(4, 3), dpi=100)
    ax.plot(np.r_[x, x[0]], np.r_[y, y[0]], color="#1D4ED8", lw=1.8)
    ax.set_xlabel("posición (pulgadas)")
    ax.set_ylabel("carga (libras)")
    ax.set_xlim(-0.08 * carrera, 1.08 * carrera)
    ax.set_ylim(fmin - 0.15 * rango, fmin + 1.2 * rango)
    ax.grid(alpha=0.3)
    fig.tight_layout()
    fig.savefig(ruta)
    plt.close(fig)


if __name__ == "__main__":
    SALIDA.mkdir(parents=True, exist_ok=True)
    orden = [c for c in CLASES for _ in range(POR_CLASE)]
    rng.shuffle(orden)                                     # que el número del archivo no delate la clase
    filas = []
    for i, clase in enumerate(orden, start=1):
        archivo = f"carta_{i:02d}.png"
        dibujar(clase, SALIDA / archivo)
        filas.append({"archivo": archivo, "clase": clase})
    pd.DataFrame(filas).to_csv(SALIDA / "etiquetas.csv", index=False)
    print(len(filas), "cartas en", SALIDA)
