# Machine Learning for Petroleum Engineers Using Python

**Cliente:** SLB Ecuador
**Institución:** Universidad de las Américas (UDLA)
**Instructor:** Carlos Enrique Mosquera Trujillo — cmosquerat@unal.edu.co

Diplomado corporativo enfocado en aplicaciones de análisis de datos para la industria petrolera. Todo el material está preparado para ejecutarse en **Google Colab** (sin instalación local).

## Contenido

| Clase | Tema | Estado |
|-------|------|--------|
| [Clase 1](clase-01/) | Fundamentos de Python (variables, tipos, `input`, `if` básico) | ✅ Publicada |
| [Clase 2](clase-02/) | Control de flujo — condicionales, listas y ciclos `for` | ✅ Publicada |
| [Clase 3](clase-03/) | pandas y carga de datos: librerías/pip, CSV, well logs (LAS) y limpieza — campo Volve | ✅ Publicada |
| [Módulo 2 · Clase 1](modulo2-clase1/) | Exploración de datos: qué es, tipos de datos, filas y columnas en pandas, revisar la tabla, distribuciones y resúmenes (costos médicos, 1.338 personas) | ✅ Lista |
| [Módulo 2 · Clase 2](modulo2-clase2/) | Distribuciones y relaciones entre variables: análisis univariado (tendencia central, asimetría, dispersión, atípicos) y bivariado (linealidad, Pearson, Spearman, multicolinealidad), con preguntas para la clase (producción diaria de 5 pozos de Volve) | ✅ Lista |
| [Módulo 3 · Clase 1](modulo3-clase1/) | ML supervisado — Regresión lineal: predecir el registro sónico (Volve) | ✅ Publicada |
| [Módulo 3 · Clase 2](modulo3-clase2/) | Clasificación — Regresión logística, métricas y **costo de negocio** (FORCE 2020) | ✅ Publicada |
| [Módulo 3 · Clase 3](modulo3-clase3/) | No linealidad — Árboles de decisión y Random Forest (litología + medidor virtual de flujo) | ✅ Publicada |
| [Módulo 3 · Clase 4](modulo3-clase4/) | Clasificación multiclase — codificación, métricas macro/weighted y matriz de penalización (facies Hugoton, SEG 2016) | ✅ Publicada |
| [Módulo 3 · Clase 5](modulo3-clase5/) | SVM y kernel trick, pipelines, validación honesta (CV, GroupKFold, fuga de información) y SMOTE — integridad de gasoductos (PHMSA) | ✅ Publicada |
| [Módulo 4 · Clase 1](modulo4-clase1/) | Aprendizaje no supervisado y K-means: las tareas sin etiquetas, agrupamiento, estandarizar, inercia, codo y silueta, perfilar los grupos (200 clientes de un centro comercial y un tramo de registros de pozo) | ✅ Lista |
| [Módulo 4 · Clase 2](modulo4-clase2/) | Reducción de dimensionalidad: el ejercicio del pozo resuelto (la caliza que encontró K-means), el problema de la dimensionalidad, PCA (componentes, varianza explicada, cargas, biplot, 3D), un índice de desgaste y t-SNE con sus limitaciones (160 países, 100 turbinas de una plataforma y 1.797 dígitos escritos a mano) | ✅ Lista |
| [Módulo 4 · Clase 3](modulo4-clase3/) | Detección de anomalías: puntaje z y regla de la caja con sus límites, error de reconstrucción con PCA, distancia al centro y bosque de aislamiento, y quitar datos atípicos del entrenamiento para mejorar un modelo (2.126 monitoreos fetales, 4.998 latidos de un electrocardiograma, 20.640 zonas de California y 6.032 pruebas de vibración de bombas electrosumergibles) | ✅ Lista |
| [Módulo 5 · Clase 1](modulo5-clase1/) | Pronosticar la producción de un pozo — series de tiempo, exploración y el primer pronóstico (campo Volve) | ✅ Publicada |
| [Módulo 5 · Clase 2](modulo5-clase2/) | El pozo avisa antes de romperse — detección temprana de incrustación en el choke con señales de sensores (3W, Petrobras) | ✅ Publicada |
| [Módulo 5 · Clase 3](modulo5-clase3/) | ¿Cuánto queda? — curvas de declinación de Arps, sesgo medido en 54 campos y DCA probabilístico auditado | ✅ Publicada |
| [Módulo 6 · Clase 1](modulo6-clase1/) | Redes neuronales: por qué se entrenan con GPU, lo que una regresión lineal no puede seguir, la neurona (entradas, pesos y sesgo), la función de activación y la ReLU, el perceptrón multicapa y cómo se arma según lo que se predice, cómo aprende una red, una red en Keras paso a paso con 768 pacientes de un estudio de diabetes, cómo leer las curvas de error para detectar el sobreajuste, y una red para imágenes con los 70.000 dígitos escritos a mano de MNIST: cómo se configura la entrada, la tasa de aprendizaje, cuántas neuronas hacen falta y la comparación con los modelos del módulo 3 | ✅ Lista |

## Clase 1: Fundamentos de Python + Control de Flujo

- [`clase-01/presentacion.pdf`](clase-01/presentacion.pdf) — slides de la sesión.
- [`clase-01/Clase_01_Fundamentos_de_Python.ipynb`](clase-01/Clase_01_Fundamentos_de_Python.ipynb) — cuaderno Colab con ejercicios y caso integrador.
- [`clase-01/presentacion.tex`](clase-01/presentacion.tex) — fuente LaTeX (Beamer).

**Contenidos cubiertos:**

1. `print()`, operaciones aritméticas
2. Variables, tipos (`int`, `float`, `str`, `bool`), conversiones
3. `input()` — leer datos del usuario
4. Comparaciones, booleanos, `if / elif / else`
5. Listas, indexing, slicing
6. Ciclos `for`, patrones acumulador/contador
7. **Caso integrador:** Reporte diario del pozo Sacha-042 (BOPD netos, márgenes, proyección mensual)

## Clase 2: Control de flujo — condicionales, listas y ciclos

- [`clase-02/presentacion.pdf`](clase-02/presentacion.pdf) — slides de la sesión.
- [`clase-02/Clase_02_Control_de_Flujo.ipynb`](clase-02/Clase_02_Control_de_Flujo.ipynb) — cuaderno Colab (los ejercicios se dejan en blanco para resolver en clase).
- [`clase-02/presentacion.tex`](clase-02/presentacion.tex) — fuente LaTeX (Beamer).

**Contenidos cubiertos:**

1. Condicionales a fondo: cuándo usar `if` solo, `if/else`, `if/elif/else`
2. La trampa `if / if / if` vs `if / elif / elif`; `else` como catch-all
3. Operadores lógicos `and`, `or`, `not` y paréntesis
4. Listas: qué son, sintaxis `[ ]`, índice desde 0, slicing
5. Métodos de lista (`.append`, `.insert`, `.remove`, `.pop`), operador `in`, listas paralelas
6. Ciclos `for`: `range()`, `enumerate()`, `zip()`
7. Patrones **acumulador**, **contador** y **filtro**
8. **Práctica integradora:** reporte de una batería de 5 pozos

## Clase 3: pandas y carga de datos — campo Volve

- [`clase-03/presentacion.pdf`](clase-03/presentacion.pdf) — slides de la sesión.
- [`clase-03/Clase_03_Pandas_Carga_Datos.ipynb`](clase-03/Clase_03_Pandas_Carga_Datos.ipynb) — cuaderno Colab (ejercicios en blanco).
- [`clase-03/presentacion.tex`](clase-03/presentacion.tex) — fuente LaTeX (Beamer).
- [`datos/volve_produccion.csv`](datos/volve_produccion.csv) — producción diaria real del campo Volve (Equinor, 15 634 filas, 7 pozos, 2007–2016).
- [`datos/volve_15-9-19.LAS`](datos/volve_15-9-19.LAS) — well log real del pozo 15/9-19 (29 754 profundidades, 7 curvas).

**Contenidos cubiertos:**

1. Qué es un dato / dataset / datos tabulares; qué es un CSV
2. Librerías: qué son, `pip` (instalar) e `import` (usar)
3. pandas: DataFrame y Series; paréntesis de diccionarios; primer DataFrame
4. Cargar archivos en Colab: URL, subida manual y Google Drive
5. Métodos básicos: `head/tail/shape/info`, `describe`, seleccionar, filtrar, columnas calculadas, `groupby`
6. Gráficos con pandas: `.plot()` (línea, barras)
7. Well logs: qué son, el formato LAS (dimensiones, curvas GR/DEN/NEU/AC/RDEP), `lasio`
8. Limpieza breve: `NaN`, `isna`, `dropna`, `fillna`
9. **Práctica integradora:** reporte de producción del campo Volve

*Datos: campo Volve, Equinor (dataset abierto, 2018).*

## Módulo 2 · Clase 1: Exploración de datos

- [`modulo2-clase1/presentacion.html`](modulo2-clase1/presentacion.html) — presentación (93 láminas). Se abre en el navegador; flechas para avanzar, F para pantalla completa.
- [`modulo2-clase1/Modulo2_Clase1_Explorar_Datos.ipynb`](modulo2-clase1/Modulo2_Clase1_Explorar_Datos.ipynb) — cuaderno Colab con 4 ejercicios.
- [`datos/insurance.csv`](datos/insurance.csv) — costos médicos de 1.338 personas (Lantz, *Machine Learning with R*; datos simulados con estadísticas del censo de EE. UU.).
- `figuras.py` imprime todas las cifras de la clase; `preparar_presentacion.py` inserta los datos en la presentación; `mknb.py` genera el cuaderno.

**Contenidos:** qué es explorar datos, para qué sirve y cuándo se hace (Tukey, el ciclo de un proyecto) · tipos de datos (continuo, discreto, nominal, binario, ordinal) y la trampa de los números que son etiquetas · qué es una librería · filas, columnas e índice en pandas: `head`, `info`, seleccionar columnas, `iloc` y `loc`, filtros, `sort_values`, `value_counts` · revisar la tabla con una lista fija (vacíos, rangos, categorías, repetidos) · distribuciones: cómo se arma un histograma, las cinco formas, el sesgo · media, mediana, moda, dispersión, percentiles, boxplot y atípicos.

## Módulo 2 · Clase 2: Distribuciones y relaciones entre variables

- [`modulo2-clase2/presentacion.html`](modulo2-clase2/presentacion.html) — presentación (75 láminas, con preguntas para la clase y su respuesta en la lámina siguiente; las láminas «En el cuaderno» van a la par del cuaderno).
- [`modulo2-clase2/Modulo2_Clase2_Distribuciones_y_Relaciones.ipynb`](modulo2-clase2/Modulo2_Clase2_Distribuciones_y_Relaciones.ipynb) — cuaderno Colab con 2 prácticas.
- [`datos/volve_pozos_diario.csv`](datos/volve_pozos_diario.csv) — producción diaria de los 5 pozos productores de Volve (9.001 filas: horas, petróleo, gas y agua). Se deja sin limpiar a propósito: se limpia en la clase 3.
- `preparar_datos.py` arma la tabla; `cifras.py` imprime todas las cifras; `preparar_presentacion.py` inserta los datos en la presentación; `mknb.py` genera el cuaderno.

**Contenidos:** análisis de datos en la era de la IA y *human in the loop* · cargar los datos · variable objetivo y variables predictoras · distribución e histograma · media, mediana y moda (sensibilidad a extremos) · simetría y asimetría, cola de la distribución, coeficiente de asimetría · varianza y desviación estándar, regla 68-95-99,7, coeficiente de variación · puntaje z (comparar escalas, estandarizar) · percentiles, cuartiles y diagrama de caja · valores atípicos: puntaje z y criterio de Tukey; atípico frente a error · poblaciones mezcladas · diagrama de dispersión: dirección, forma y fuerza · linealidad y por qué es rara · covarianza y correlación de Pearson · Spearman y relaciones monótonas · cuarteto de Anscombe · variable de confusión · matriz de correlación y multicolinealidad · fuga de información · guía de revisión según el tipo de problema.

*Datos: campo Volve (Equinor), dataset abierto.*

## Módulo 3 · Clase 1: Regresión lineal — predecir el sónico

- [`modulo3-clase1/presentacion.pdf`](modulo3-clase1/presentacion.pdf) — slides (47 págs).
- [`modulo3-clase1/Modulo3_Clase1_Regresion_Lineal.ipynb`](modulo3-clase1/Modulo3_Clase1_Regresion_Lineal.ipynb) — cuaderno Colab (prácticas en blanco).
- [`datos/volve_registros.csv`](datos/volve_registros.csv) — registros del pozo 15/9-19 listos para ML (6 893 profundidades × 6 columnas, sin NaN).

**Contenidos:** qué es ML (supervisado/regresión) · relaciones entre variables · correlación (dirección + firmeza) · linealidad y sus límites · regresión simple y múltiple (sklearn) · métricas RMSE/MAE/R² con criterios y valores aceptables · estandarización y data leakage · train/test split y overfitting · caso: reconstruir el registro sónico cuando el sensor falla.

## Módulo 3 · Clase 2: Clasificación — métricas y costo de negocio

- [`modulo3-clase2/presentacion.pdf`](modulo3-clase2/presentacion.pdf) — slides (49 págs).
- [`modulo3-clase2/Modulo3_Clase2_Clasificacion.ipynb`](modulo3-clase2/Modulo3_Clase2_Clasificacion.ipynb) — cuaderno Colab (prácticas en blanco).
- [`datos/litologia_force2020.csv`](datos/litologia_force2020.csv) — registros de 11 pozos del Mar del Norte con litología interpretada por geólogos (62 792 filas). La etiqueta viene **como texto** (`Sandstone`/`Shale`): binarizarla es parte del ejercicio.

**Contenidos:** el mapa del ML (supervisado vs no supervisado; regresión vs clasificación) · el problema: ¿roca reservorio o sello? · por qué la recta falla con sí/no · sigmoide y **regresión logística** (qué es, para qué sirve, cómo leerla) · exploración a fondo (crossplot neutrón–densidad, matriz de correlación, boxplots por clase, perfil de pozo, balance por pozo) · desbalance de clases · **binarización del target** (preprocesamiento: por qué el modelo no entiende texto y por qué importa cuál clase es el `1`) · **métricas a fondo**: la analogía del detector de gas, matriz de confusión con nombres de negocio, precision vs recall (de dónde sale cada una), F1, criterios y valores aceptables · **el costo de negocio**: matriz de costos, el umbral como perilla de decisión y el modelo con peor accuracy que le conviene a la empresa.

*Datos: FORCE 2020 Machine Learning Contest (Noruega) — dataset abierto.*

## Módulo 3 · Clase 3: No linealidad — Árboles y Random Forest

- [`modulo3-clase3/presentacion.pdf`](modulo3-clase3/presentacion.pdf) — slides (42 págs).
- [`modulo3-clase3/Modulo3_Clase3_Arboles_RandomForest.ipynb`](modulo3-clase3/Modulo3_Clase3_Arboles_RandomForest.ipynb) — cuaderno Colab (prácticas en blanco).
- [`datos/operacion_pozos_volve.csv`](datos/operacion_pozos_volve.csv) — operación diaria de 5 pozos productores de Volve (7 862 días: presiones, temperatura, choke → oil medido).

**Contenidos:** qué es la no linealidad (el paso deja de ser parejo; ejemplos de campo) · las dos lunas y el fracaso de la frontera recta · árboles de decisión desde cero (ejemplo cotidiano de operación, anatomía raíz/hojas/profundidad, cómo la máquina elige cada corte, el primer corte real GR=49) · overfitting visible (train 1.000) · Random Forest (diversidad + voto) · **métricas a fondo del bosque** (matriz de confusión, precision/recall, marcador completo, umbral por costo: logística 5 953 → RF+umbral 1 150, −81 %) · cómo reportarlo al que decide · bonus regresión: medidor virtual de flujo (MAE 583 → 78 Sm³/día).

*Datos: FORCE 2020 y campo Volve (Equinor) — datasets abiertos.*

## Módulo 3 · Clase 4: Clasificación multiclase — el mapa de facies

- [`modulo3-clase4/presentacion.pdf`](modulo3-clase4/presentacion.pdf) — slides (54 págs).
- [`modulo3-clase4/Modulo3_Clase4_Multiclase_Facies.ipynb`](modulo3-clase4/Modulo3_Clase4_Multiclase_Facies.ipynb) — cuaderno Colab (mini-ejercicios y prácticas en blanco).
- [`datos/hugoton_facies.csv`](datos/hugoton_facies.csv) — facies del campo Hugoton, Kansas (concurso SEG 2016: 4 149 intervalos, 10 pozos, 5 registros + contexto, 9 facies).

**Contenidos:** qué es una facies y por qué es un mapa de calidad de roca · exploración a fondo (registros uno a uno, perfil de pozo, balance 7:1) · datos faltantes e **imputación** (menú de métodos y cómo la distribución decide media vs mediana) · **codificación** completa: binarizar / LabelEncoder / one-hot, la trampa del orden falso (la facies 4.37 no existe) · RF multiclase (mismo código, acc 0.764 vs tonto 0.229) · **métricas multiclase**: matriz 9×9 leída geológicamente (67 % de errores en facies vecinas), precision/recall por clase, **macro vs weighted** y el modelo perezoso ciego a clases raras · **matriz de penalización** (costo 1 718 → 379) y cómo reportarlo al que decide · parámetros vs hiperparámetros y **GridSearchCV** básico.

*Datos: SEG 2016 Machine Learning Contest (Hall, 2016) — dataset abierto.*

## Módulo 3 · Clase 5: SVM, pipelines y validación honesta — cierre del módulo

- [`modulo3-clase5/presentacion.pdf`](modulo3-clase5/presentacion.pdf) — slides (47 págs).
- [`modulo3-clase5/Modulo3_Clase5_SVM_Pipelines_Validacion.ipynb`](modulo3-clase5/Modulo3_Clase5_SVM_Pipelines_Validacion.ipynb) — cuaderno Colab (mini-ejercicios y prácticas en blanco).
- [`datos/phmsa_gasoductos.csv`](datos/phmsa_gasoductos.csv) — 638 incidentes reales en gasoductos de transmisión (PHMSA/DOT EE. UU., 2010–hoy): características de la línea, causa investigada, ignición y costo en dólares.

**Contenidos:** problema nuevo de integridad de ductos (¿fue corrosión? ¿la fuga se enciende?) con costos reales · **SVM**: margen máximo y vectores de soporte (la carretera más ancha) · el desastre de no escalar (0.776) y **pipelines** como honestidad automatizada (0.823, el tubo con `make_pipeline`) · **kernel trick** gráfico: círculos 58 %→100 % con la dimensión creada a mano y el plano 3D, las lunas por última vez, perillas `gamma` y `C` · la lección honesta (el lineal empata en datos tabulares reales) · **validación honesta**: `cross_val_score`, `GridSearchCV` sobre el tubo (`svc__C`), la **fuga de información medida en vivo** (0.823→0.906 con una columna post-incidente) y **GroupKFold** — la deuda del módulo pagada: facies con pozos por fuera **0.78→0.53** · **SMOTE** para la ignición (12 %): recall 0.00→0.35 con el trade-off en dólares · cierre del módulo: marcador y mapa de modelos.

*Datos: PHMSA (U.S. DOT) — datos públicos del gobierno de EE. UU.*

### Abrir el notebook en Colab

Dentro de Colab: `File → Open notebook → GitHub → cmosquerat/slb-diplomado` y selecciona el `.ipynb` de la clase.


---

## Módulo 4 · Clase 1: Aprendizaje no supervisado y K-means

- [`modulo4-clase1/presentacion.html`](modulo4-clase1/presentacion.html) — presentación (54 láminas, con el algoritmo animado paso a paso y controles para probar otras inicializaciones y otros números de grupos).
- [`modulo4-clase1/Modulo4_Clase1_Agrupamiento_KMeans.ipynb`](modulo4-clase1/Modulo4_Clase1_Agrupamiento_KMeans.ipynb) — cuaderno Colab con 2 ejercicios abiertos.
- [`datos/clientes_centro_comercial.csv`](datos/clientes_centro_comercial.csv) — 200 clientes de un centro comercial (género, edad, ingreso anual en dólares y puntaje de gasto). Son datos de práctica, con las columnas en español.
- [`datos/registros_pozo.csv`](datos/registros_pozo.csv) — los registros de pozo del módulo 3. De ahí sale la demostración: un tramo del Pozo 3 con arenisca y lutita.
- [`datos/registros_tramo.csv`](datos/registros_tramo.csv) — el mismo tramo con una roca más y sin la columna de la roca (2.847 filas). Es el ejercicio 2.
- [`datos/registros_tramo_geologo.csv`](datos/registros_tramo_geologo.csv) — todas las filas del tramo con la roca que marcó el geólogo (3.240 filas, cinco rocas). Se abre al final, para comparar.
- `preparar_datos.py` arma la tabla de clientes y `preparar_datos_tramo.py`, los dos archivos del tramo (desde los datos abiertos de FORCE 2020); `cifras.py` calcula todas las cifras; `preparar_presentacion.py` inserta los datos en la presentación; `mknb.py` genera el cuaderno.

**Contenidos:** qué cambia cuando no hay una columna con la respuesta · las tareas del aprendizaje no supervisado (agrupamiento, detección de anomalías, reducción de dimensionalidad, reglas de asociación) y cómo reconocer cada una · para qué se agrupa y qué ventajas tiene · K-means: distancia euclidiana, estandarización, centroides, asignación y actualización, iteraciones y convergencia, inercia, inicialización y `n_init` · el número de grupos: el problema, el método del codo y la silueta · perfilar los grupos: por qué hace falta, cómo se lee un perfil, nombrar y decidir · K-means en un tramo de pozo: demostración con dos rocas y ejercicio donde hay que encontrar cuántos grupos hay y compararlos con lo que marcó el geólogo.

## Módulo 4 · Clase 2: Reducción de dimensionalidad: PCA y t-SNE

- [`modulo4-clase2/presentacion.html`](modulo4-clase2/presentacion.html) — presentación (67 láminas: la formación de la creta animada, una recta que se gira para encontrar el primer componente, nubes de países en 3D que se giran con el mouse, un biplot que se lee con el mouse y los mapas de t-SNE).
- [`modulo4-clase2/Modulo4_Clase2_Reduccion_Dimensionalidad.ipynb`](modulo4-clase2/Modulo4_Clase2_Reduccion_Dimensionalidad.ipynb) — cuaderno Colab con 6 ejercicios abiertos.
- [`datos/paises_indicadores.csv`](datos/paises_indicadores.csv) — 160 países con 14 indicadores del Banco Mundial (salud, población, servicios y economía; el valor más reciente entre 2019 y 2022), con su región y su grupo de ingreso. Datos abiertos, licencia CC BY 4.0.
- [`datos/turbinas_plataforma.csv`](datos/turbinas_plataforma.csv) — 100 turbinas seguidas de nuevas a la falla (20.631 ciclos, 14 sensores con nombres en español). Sale de `datos/flota_turbomaquinas_nasa.csv` (C-MAPSS, FD001).
- Los registros del tramo de pozo son los de la clase 1, los análisis de crudos (`datos/analisis_crudos.csv`, ejercicio 6) son los del módulo 3 y los dígitos vienen con scikit-learn (`load_digits`).
- `preparar_datos.py` arma la tabla de países desde la API del Banco Mundial y `preparar_datos_turbinas.py`, la de las turbinas; `cifras.py` calcula todas las cifras; `preparar_presentacion.py` inserta los datos en la presentación; `fuentes/armar.sh` arma la presentación; `mknb.py` genera el cuaderno.

**Contenidos:** el ejercicio 2 de la clase 1 resuelto paso a paso (número de grupos, perfil, profundidad y comparación con el geólogo) y cómo se formó la creta · el problema de la dimensionalidad: 91 pares de gráficos, información repetida y lo repetido que cuenta doble · qué es reducir la dimensionalidad y dónde se usa · PCA con dos indicadores: estandarizar, la recta que deja las sombras más dispersas, el puntaje, las cargas y lo que se pierde · en 3D: cuándo los puntos quedan casi en un plano o casi en una recta · con 14 indicadores: varianza explicada, cuántos componentes, mapa de calor de las cargas, nombrar los componentes, biplot y mapa en 3D · un índice de desgaste para turbinas de gas que sigue a la falla mejor que cualquier sensor · ejercicio con 8.693 crudos: el primer componente de cinco propiedades sigue a la gravedad API sin haberla visto · cuándo PCA no alcanza: la espiral, los dígitos y t-SNE (cómo trabaja, la perplejidad y sus limitaciones) · PCA frente a t-SNE.

## Módulo 4 · Clase 3: Detección de anomalías

- [`modulo4-clase3/presentacion.html`](modulo4-clase3/presentacion.html) — presentación (67 láminas: qué se busca y cuándo se usa la detección de anomalías, con un escenario a la vez, el monitoreo fetal dibujado paso a paso, el puntaje z con un control para mover el límite, el análisis de PCA de los latidos, un latido y el que PCA recupera, los cortes al azar del bosque de aislamiento, un control para decidir cuántas filas marcar y una recta que cambia al quitar cuatro casas atípicas).
- [`modulo4-clase3/Modulo4_Clase3_Deteccion_de_Anomalias.ipynb`](modulo4-clase3/Modulo4_Clase3_Deteccion_de_Anomalias.ipynb) — cuaderno Colab con 6 ejercicios abiertos.
- [`datos/monitoreo_fetal.csv`](datos/monitoreo_fetal.csv) — 2.126 monitoreos del corazón del bebé antes del parto, con siete medidas y la calificación de tres obstetras (normal, sospechoso, patológico). Sale de Cardiotocography (UCI, Universidad de Oporto), con las columnas en español.
- [`datos/latidos_ecg.csv`](datos/latidos_ecg.csv) — 4.998 latidos de un electrocardiograma, cada uno con 140 puntos, marcados como normal o anormal (ECG5000).
- [`datos/vibracion_bombas.csv`](datos/vibracion_bombas.csv) — 6.032 pruebas de vibración de 11 bombas electrosumergibles, con tres medidas y el diagnóstico del especialista. Sale de ESPset (Universidad Federal de Espírito Santo, con apoyo de Petrobras; licencia CC BY 4.0).
- [`datos/casas_california.csv`](datos/casas_california.csv) — 20.640 zonas de California (censo de 1990) con ocho medidas y el precio de sus casas, con las columnas en español. Es el conjunto California Housing de scikit-learn (Pace y Barry, 1997).
- [`datos/casas_condado_king.csv`](datos/casas_condado_king.csv) — 21.613 casas vendidas entre 2014 y 2015 en el condado de King (Seattle, Estados Unidos) con ocho datos y su precio, con las columnas en español. Es el conjunto público "house_sales" de OpenML (42092). Se usa en el ejercicio 5; lo arma `modulo4-clase3/preparar_casas_king.py`.
- `preparar_datos.py` arma los tres primeros archivos desde las fuentes y `preparar_casas.py`, el de las casas; `cifras.py` calcula todas las cifras; `preparar_presentacion.py` inserta los datos en la presentación; `fuentes/armar.sh` arma la presentación; `mknb.py` genera el cuaderno.

**Contenidos:** qué es una anomalía y qué puede ser (un error, lo que se busca o algo nuevo), con el caso del agujero de la capa de ozono · una columna a la vez: el puntaje z, la regla de la caja y dónde dejan de servir (columnas llenas de ceros, lo raro en otra columna) · cuando cada fila es una curva: el error de reconstrucción con PCA, el umbral y por qué más componentes no ayudan · varias columnas a la vez: la distancia al centro y el bosque de aislamiento (Isolation Forest), y quién decide cuántas filas se marcan · limpiar antes de entrenar: quitar los datos atípicos del entrenamiento puede mejorar un modelo, sin tocar los datos de prueba, y el criterio para decidir qué filas se quitan · el caso aplicado: qué pruebas de vibración de bombas electrosumergibles mandar a revisar, y por qué cada bomba tiene su propio normal · un dato atípico es un candidato a revisar, no un error.

## Módulo 5 · Clase 2: el pozo avisa antes de romperse

- [`modulo5-clase2/presentacion.pdf`](modulo5-clase2/presentacion.pdf) — slides (49 láminas).
- [`modulo5-clase2/Modulo5_Clase2_Deteccion_En_Senales.ipynb`](modulo5-clase2/Modulo5_Clase2_Deteccion_En_Senales.ipynb) — cuaderno Colab (118 celdas, EDA de 15–20 min al inicio).
- [`modulo5-clase2/figuras.py`](modulo5-clase2/figuras.py) — genera las 15 figuras **y todas las cifras** de las láminas.
- [`modulo5-clase2/preparar_datos.py`](modulo5-clase2/preparar_datos.py) — arma el CSV desde la fuente original.
- [`datos/pozos_3w_incrustacion.csv`](datos/pozos_3w_incrustacion.csv) — 315 horas de sensores de 5 pozos submarinos, etiquetadas segundo a segundo.

Un pozo submarino a 1 200 m de profundidad. El choke de producción se incrusta con sal y
se va cerrando solo. Cuando la alarma de la sala de control suena, el pozo ya está en
falla. **¿Cuánto antes se puede saber?**

La clase explica desde cero qué es un choke, por qué al taparse la presión de arriba sube
y la temperatura de abajo baja (Joule–Thomson), y qué es exactamente una serie de tiempo.
Después mide la alarma que ya existe —**8 de 10 casos, 101 minutos tarde**— y la usa como
récord a batir, obligando a todo lo demás al mismo presupuesto de falsas alarmas.

**Contenidos cubiertos:**

1. El choke: qué es, por qué existe y por qué no se deja abierto · el efecto Joule–Thomson
2. Qué es una serie de tiempo, y qué es una etiqueta puesta por una persona
3. EDA completo: qué sensores existen de verdad (un pozo tiene solo dos), en qué rango
   trabaja cada pozo, cuánto dura la ventana de aviso
4. La alarma de umbral de 3 desviaciones, medida sobre las 10 grabaciones
5. De la señal a una tabla: nivel, ruido y pendiente sobre ventanas de 30 minutos
6. Random Forest validado con `GroupKFold` **por pozo** — un pozo que el modelo nunca vio
7. **La escalera:** los números crudos detectan 2 de 10; compararlos con la propia hora
   normal del pozo detecta **10 de 10 y avisa 74 minutos antes**. Promediar y agregar
   ruido/pendiente **no mejoran**, y se dice
8. El umbral como decisión de negocio, no técnica
9. Las «falsas alarmas» que no lo eran: se concentran justo antes de la etiqueta
10. **Práctica:** el pozo con solo dos sensores, con el primer paso resuelto

*Datos: 3W Dataset v2.0.0, Petrobras — CC BY 4.0. Vargas et al. (2019), JPSE 181, 106223.*

Ver también [`docs/modulo5-retrospectiva-y-ruta.md`](docs/modulo5-retrospectiva-y-ruta.md):
retrospectiva de la Clase 1, reglas de diseño del módulo y hoja de ruta de las 10 h.


---

## Módulo 5 · Clase 3: ¿cuánto queda?

- [`modulo5-clase3/presentacion.pdf`](modulo5-clase3/presentacion.pdf) — slides (56 láminas).
- [`modulo5-clase3/Modulo5_Clase3_Curvas_De_Declinacion.ipynb`](modulo5-clase3/Modulo5_Clase3_Curvas_De_Declinacion.ipynb) — cuaderno Colab (118 celdas, EDA de 15–20 min al inicio y una **animación** que dobla el eje en vivo).
- [`modulo5-clase3/figuras.py`](modulo5-clase3/figuras.py) — genera las 17 figuras **y todas las cifras** de las láminas.
- [`modulo5-clase3/preparar_datos.py`](modulo5-clase3/preparar_datos.py) — arma el CSV desde la fuente original.
- [`datos/campos_noruega_declinacion.csv`](datos/campos_noruega_declinacion.csv) — 54 campos del Mar del Norte alineados desde su pico, hasta 49 años de historia.

Un campo pasó su pico hace cinco años. Gerencia decide si sigue invirtiendo o lo prepara
para abandono. **¿Cuánto petróleo le queda en los próximos siete años?**

Lo que hace especial a esta clase: los 54 campos **ya produjeron** esos doce años. Se
puede tapar la mitad, pronosticar, destapar y ver quién tenía razón. Es una auditoría,
no una simulación.

**Contenidos cubiertos:**

1. Por qué declina un campo: presión, agua y gas liberado — las tres causas, desde cero
2. Alinear desde el **pico** y no por calendario · comparar cada campo consigo mismo
3. **Arps (1945)**: la exponencial es la recta sobre el logaritmo de la Clase 1, ahora
   con nombre y autor. Qué es **D**, la tasa de declinación
4. **Cómo se encuentra el pico**, que no es «el mes de mayor producción»: el máximo crudo
   y el suavizado coinciden en solo **2 de 66 campos**, y se separan hasta 58 meses.
   Cuando hay meseta o redesarrollo, el pico **no es un dato: es una decisión**
5. **Qué quiere decir «ajustar»**: minimizar la suma de errores al cuadrado, mostrado con
   barras. Y la diferencia real entre `polyfit` y `curve_fit` — el primero **despeja** una
   fórmula (se resuelve a mano en el cuaderno y da idéntico), el segundo **camina** cuesta
   abajo por un valle largo donde `Di` y `b` se compensan entre sí
6. **Qué es b**, por donde se entiende: no cambia cuánto declina el campo hoy, cambia
   cuánto va a declinar mañana
7. **Por qué sirve doblar el eje**, mostrado en movimiento: una animación deforma el eje
   de forma continua (λ de 1 a 0) y se ve cómo la «panza» del residuo se aplana, de
   **0,50 a 0,06**. Y el resultado honesto: el logaritmo endereza en **33 de 53 campos**
   — el tercio que falla es el que tiene cola, y es la razón de que exista la hiperbólica
4. **El defecto, medido en 54 campos:** la exponencial no falla al azar, falla siempre
   para el mismo lado — sesgo de **−7 %**. Error y sesgo no son lo mismo
5. La **hiperbólica** y el exponente **b**, que es la cola del campo. Se gana su lugar:
   mata el sesgo (−7 % → +1 %) y baja el peor caso de 41 % a **29 %**
6. **El límite económico**: un campo no produce hasta cero, produce hasta que deja de
   pagar sus costos fijos. La curva elegida decide **el año de cierre** — en Draugen,
   19 años con la exponencial contra 54 con la hiperbólica frenada
7. **La trampa de la cola**: sin freno, la hiperbólica dice que **12 de 54 campos no se
   mueren nunca**. La corrección estándar (declinación terminal del 5 %/año) los baja a 4
8. **El sesgo, en dólares**: ese −7 % son **USD 264 millones** por campo y
   **USD 11.400 millones** en los 54 juntos — y como va siempre para el mismo lado,
   en una cartera no se compensa, se suma
9. **P10 / P50 / P90** explicados como lo que son: una promesa verificable
10. La banda construida con **análogos**, dejando siempre el propio campo fuera del grupo
11. **Calibración** — la única prueba de que un intervalo es honesto. La banda prometía
    80 % y cumplió **76 %** en 41 de 54 campos
12. Lo que el método **no** autoriza a decir
13. **Práctica:** el campo Gullfaks de punta a punta, con el primer paso resuelto

*Datos: Sokkeldirektoratet (Norwegian Offshore Directorate), datos abiertos. Arps, J. J.
(1945), Analysis of Decline Curves, Trans. AIME 160(01), 228–247.*

### Compilar la presentación localmente

Requiere TeX Live con `minted`, `tcolorbox`, `FiraSans`, `fontawesome5`:

```bash
cd clase-01
pdflatex -shell-escape presentacion.tex
pdflatex -shell-escape presentacion.tex  # segunda pasada para referencias
```

## Módulo 6 · Clase 1: Redes neuronales

- [`modulo6-clase1/presentacion.html`](modulo6-clase1/presentacion.html) — presentación (70 láminas: la CPU y la GPU haciendo las mismas cuentas, la neurona dibujada paso a paso con sus entradas, sus pesos y su sesgo, una recta que se mueve con dos controles, la ReLU con su control, la función que arma la red con 1, 2, 4 y 8 neuronas, el perceptrón multicapa armado por capas, el ciclo de entrenamiento, el valle del error con tres tasas de aprendizaje, una red que se entrena en vivo, la red de Keras dibujada junto a su código, las curvas de error con subajuste, buen ajuste y sobreajuste, una imagen vista como tabla de números, la imagen que se aplana y se escala paso a paso, y las diez probabilidades que la red le da a cada dígito).
- [`modulo6-clase1/Modulo6_Clase1_Redes_Neuronales.ipynb`](modulo6-clase1/Modulo6_Clase1_Redes_Neuronales.ipynb) — cuaderno Colab con 7 ejercicios abiertos. Usa Keras, que Colab ya trae instalado.
- [`datos/diabetes_pima.csv`](datos/diabetes_pima.csv) — 768 pacientes de un estudio médico de Estados Unidos publicado en 1988: ocho medidas de un examen (embarazos, glucosa, presión, pliegue de piel, insulina, índice de masa corporal, antecedentes familiares y edad) y el resultado de la prueba de diabetes, con las columnas en español. Sale de Pima Indians Diabetes Database (Instituto Nacional de Diabetes y Enfermedades Digestivas y Renales de Estados Unidos), en la copia de OpenML. Los ceros en glucosa, presión, pliegue, insulina e índice de masa corporal quieren decir que el dato no se midió.
- Las imágenes de la parte 7 son las de MNIST (60.000 dígitos escritos a mano para entrenar y 10.000 para probar, de 28 × 28 píxeles). Keras las descarga la primera vez, así que no hay archivo en `datos/`.
- `preparar_datos.py` arma el archivo de diabetes desde la fuente; `cifras.py` calcula todas las cifras (entrena las redes y tarda unos minutos; con `--diabetes` o `--mnist` calcula solo una parte); `preparar_presentacion.py` inserta los datos en la presentación; `fuentes/armar.sh` arma la presentación; `mknb.py` genera el cuaderno.

**Contenidos:** por qué las redes neuronales se entrenan con GPU, cuándo hace falta y cómo se activa en Colab · una regresión lineal no puede seguir una relación no lineal (ejercicio con una onda de ejemplo) · la neurona: qué es una entrada, el peso, el sesgo y la suma ponderada, con dos entradas y con muchas · por qué sumar neuronas lineales da otra función lineal · la función de activación y la ReLU: una función lineal por tramos, y cómo la suma de varias neuronas aproxima una relación no lineal · tangente hiperbólica, sigmoide y softmax, y dónde se usa cada una · el perceptrón multicapa: capa de entrada, capas ocultas y capa de salida, y cómo se eligen la salida y la función de pérdida según lo que se predice · cómo aprende una red: pesos al azar, pérdida, retropropagación, tasa de aprendizaje, lotes y épocas · Keras paso a paso: definir, compilar, entrenar y evaluar, y cómo pedirle una red a un asistente de IA · las curvas de error de entrenamiento y validación: subajuste, buen ajuste y sobreajuste, y la parada temprana · la comparación con la regresión logística y el bosque aleatorio · una red para imágenes: una imagen es una tabla de números, cómo se configura la entrada (aplanar y escalar), la salida de diez clases con softmax, el efecto de la tasa de aprendizaje, cuántas neuronas y capas hacen falta, la comparación con la regresión logística y el bosque aleatorio sobre las mismas imágenes, y cuándo conviene una red neuronal y cuándo no.
